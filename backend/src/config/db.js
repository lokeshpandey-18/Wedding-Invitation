const fs = require('fs');
const path = require('path');
const dns = require('dns');
const mongoose = require('mongoose');

// Use Google Public DNS for Node SRV/Atlas lookups when local Windows DNS refuses SRV queries
try {
  dns.setServers(['8.8.8.8', '8.8.4.4']);
} catch (e) {}

const DATA_DIR = path.join(__dirname, '../../data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

let isMongoConnected = false;

// Mongoose Schemas (strict: false preserves all dynamic nested wedding fields cleanly)
const adminSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true, lowercase: true, trim: true },
  password: String,
  role: { type: String, default: 'admin' }
}, { timestamps: true, strict: false });

const invitationSchema = new mongoose.Schema({
  slug: { type: String, unique: true, index: true },
  status: { type: String, default: 'draft', index: true },
  blessingCount: { type: Number, default: 0 }
}, { timestamps: true, strict: false });

const rsvpSchema = new mongoose.Schema({
  invitationId: { type: String, index: true },
  invitationSlug: String
}, { timestamps: true, strict: false });

const blessingSchema = new mongoose.Schema({
  invitationId: { type: String, index: true },
  invitationSlug: String
}, { timestamps: true, strict: false });

const AdminModel = mongoose.models.Admin || mongoose.model('Admin', adminSchema);
const InvitationModel = mongoose.models.Invitation || mongoose.model('Invitation', invitationSchema);
const RsvpModel = mongoose.models.Rsvp || mongoose.model('Rsvp', rsvpSchema);
const BlessingModel = mongoose.models.Blessing || mongoose.model('Blessing', blessingSchema);

function serializeDoc(doc) {
  if (!doc) return null;
  const obj = typeof doc.toObject === 'function' ? doc.toObject() : { ...doc };
  if (obj._id) obj._id = String(obj._id);
  return obj;
}

// Initial schema structure for JSON fallback storage
const defaultData = {
  admins: [],
  invitations: [],
  rsvps: [],
  blessings: []
};

function ensureFileDB() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(defaultData, null, 2), 'utf8');
  }
}

function readFileDB() {
  ensureFileDB();
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading JSON DB, reinitializing:', err);
    return defaultData;
  }
}

function writeFileDB(data) {
  ensureFileDB();
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
}

// Connect Database (Tries MongoDB Atlas/local, falls back gracefully to JSON file store)
async function connectDB() {
  const mongoURI = process.env.MONGO_URI || process.env.MONGODB_URI;

  if (mongoURI) {
    try {
      console.log('Connecting to MongoDB...');
      await mongoose.connect(mongoURI, { serverSelectionTimeoutMS: 10000 });
      isMongoConnected = true;
      console.log('✓ Successfully connected to MongoDB Atlas Database');
      return;
    } catch (err) {
      console.warn('! MongoDB connection failed, switching to Local JSON Database:');
      console.warn(err.message);
    }
  } else {
    console.log('ℹ No MONGO_URI provided in env. Initializing Local Document Database.');
  }

  ensureFileDB();
  console.log('✓ Local Document Database active at:', DB_FILE);
}

// Unified Repository API (MongoDB when connected, JSON file fallback otherwise)
const db = {
  isMongo: () => isMongoConnected,

  admins: {
    findOne: async (query) => {
      if (isMongoConnected) {
        const doc = await AdminModel.findOne(query);
        return serializeDoc(doc);
      }
      const data = readFileDB();
      return data.admins.find(a => {
        for (let key in query) {
          if (a[key] !== query[key]) return false;
        }
        return true;
      }) || null;
    },
    findById: async (id) => {
      if (isMongoConnected) {
        if (!mongoose.Types.ObjectId.isValid(id)) return null;
        const doc = await AdminModel.findById(id);
        return serializeDoc(doc);
      }
      const data = readFileDB();
      return data.admins.find(a => a._id === id || a.id === id) || null;
    },
    create: async (doc) => {
      if (isMongoConnected) {
        const { _id, ...rest } = doc;
        const created = await AdminModel.create(rest);
        return serializeDoc(created);
      }
      const data = readFileDB();
      const newDoc = {
        _id: doc._id || 'admin_' + Date.now(),
        ...doc,
        createdAt: doc.createdAt || new Date().toISOString()
      };
      data.admins.push(newDoc);
      writeFileDB(data);
      return newDoc;
    },
    update: async (id, updateData) => {
      if (isMongoConnected) {
        if (!mongoose.Types.ObjectId.isValid(id)) return null;
        const updated = await AdminModel.findByIdAndUpdate(id, updateData, { new: true });
        return serializeDoc(updated);
      }
      const data = readFileDB();
      const idx = data.admins.findIndex(a => a._id === id || a.id === id);
      if (idx === -1) return null;
      data.admins[idx] = { ...data.admins[idx], ...updateData, updatedAt: new Date().toISOString() };
      writeFileDB(data);
      return data.admins[idx];
    }
  },

  invitations: {
    find: async (query = {}) => {
      if (isMongoConnected) {
        const filter = {};
        if (query.status) filter.status = query.status;
        const docs = await InvitationModel.find(filter).sort({ createdAt: -1 });
        return docs.map(serializeDoc);
      }
      const data = readFileDB();
      let results = [...data.invitations];
      if (query.status) {
        results = results.filter(i => i.status === query.status);
      }
      return results.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    },
    findOne: async (query) => {
      if (isMongoConnected) {
        const doc = await InvitationModel.findOne(query);
        return serializeDoc(doc);
      }
      const data = readFileDB();
      return data.invitations.find(inv => {
        for (let key in query) {
          if (inv[key] !== query[key]) return false;
        }
        return true;
      }) || null;
    },
    findById: async (id) => {
      if (isMongoConnected) {
        if (!mongoose.Types.ObjectId.isValid(id)) return null;
        const doc = await InvitationModel.findById(id);
        return serializeDoc(doc);
      }
      const data = readFileDB();
      return data.invitations.find(inv => inv._id === id || inv.id === id) || null;
    },
    findBySlug: async (slug) => {
      if (isMongoConnected) {
        const doc = await InvitationModel.findOne({ slug });
        return serializeDoc(doc);
      }
      const data = readFileDB();
      return data.invitations.find(inv => inv.slug === slug) || null;
    },
    create: async (doc) => {
      if (isMongoConnected) {
        const { _id, ...rest } = doc;
        const created = await InvitationModel.create(rest);
        return serializeDoc(created);
      }
      const data = readFileDB();
      const newDoc = {
        _id: doc._id || 'inv_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
        ...doc,
        createdAt: doc.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      data.invitations.push(newDoc);
      writeFileDB(data);
      return newDoc;
    },
    updateById: async (id, updateData) => {
      if (isMongoConnected) {
        if (!mongoose.Types.ObjectId.isValid(id)) return null;
        const { _id, ...rest } = updateData;
        const updated = await InvitationModel.findByIdAndUpdate(id, { $set: rest }, { new: true });
        return serializeDoc(updated);
      }
      const data = readFileDB();
      const idx = data.invitations.findIndex(inv => inv._id === id || inv.id === id);
      if (idx === -1) return null;
      data.invitations[idx] = {
        ...data.invitations[idx],
        ...updateData,
        updatedAt: new Date().toISOString()
      };
      writeFileDB(data);
      return data.invitations[idx];
    },
    deleteById: async (id) => {
      if (isMongoConnected) {
        if (!mongoose.Types.ObjectId.isValid(id)) return false;
        const res = await InvitationModel.findByIdAndDelete(id);
        if (!res) return false;
        await RsvpModel.deleteMany({ invitationId: id });
        await BlessingModel.deleteMany({ invitationId: id });
        return true;
      }
      const data = readFileDB();
      const idx = data.invitations.findIndex(inv => inv._id === id || inv.id === id);
      if (idx === -1) return false;
      data.invitations.splice(idx, 1);
      data.rsvps = data.rsvps.filter(r => r.invitationId !== id);
      writeFileDB(data);
      return true;
    },
    count: async (query = {}) => {
      if (isMongoConnected) {
        return await InvitationModel.countDocuments(query);
      }
      const data = readFileDB();
      if (!query || Object.keys(query).length === 0) return data.invitations.length;
      return data.invitations.filter(inv => {
        for (let key in query) {
          if (inv[key] !== query[key]) return false;
        }
        return true;
      }).length;
    }
  },

  rsvps: {
    find: async (query = {}) => {
      if (isMongoConnected) {
        const docs = await RsvpModel.find(query).sort({ createdAt: -1 });
        return docs.map(serializeDoc);
      }
      const data = readFileDB();
      let results = [...data.rsvps];
      if (query.invitationId) results = results.filter(r => r.invitationId === query.invitationId);
      if (query.attendingStatus) results = results.filter(r => r.attendingStatus === query.attendingStatus);
      return results.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    },
    findById: async (id) => {
      if (isMongoConnected) {
        if (!mongoose.Types.ObjectId.isValid(id)) return null;
        return serializeDoc(await RsvpModel.findById(id));
      }
      const data = readFileDB();
      return data.rsvps.find(r => r._id === id || r.id === id) || null;
    },
    create: async (doc) => {
      if (isMongoConnected) {
        const { _id, ...rest } = doc;
        return serializeDoc(await RsvpModel.create(rest));
      }
      const data = readFileDB();
      const newDoc = {
        _id: doc._id || 'rsvp_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
        ...doc,
        createdAt: doc.createdAt || new Date().toISOString()
      };
      data.rsvps.push(newDoc);
      writeFileDB(data);
      return newDoc;
    },
    deleteById: async (id) => {
      if (isMongoConnected) {
        if (!mongoose.Types.ObjectId.isValid(id)) return false;
        const res = await RsvpModel.findByIdAndDelete(id);
        return Boolean(res);
      }
      const data = readFileDB();
      const idx = data.rsvps.findIndex(r => r._id === id || r.id === id);
      if (idx === -1) return false;
      data.rsvps.splice(idx, 1);
      writeFileDB(data);
      return true;
    },
    count: async (query = {}) => {
      if (isMongoConnected) {
        return await RsvpModel.countDocuments(query);
      }
      const data = readFileDB();
      if (!query || Object.keys(query).length === 0) return data.rsvps.length;
      return data.rsvps.filter(r => {
        for (let key in query) {
          if (r[key] !== query[key]) return false;
        }
        return true;
      }).length;
    }
  },

  blessings: {
    find: async (query = {}) => {
      if (isMongoConnected) {
        const docs = await BlessingModel.find(query).sort({ createdAt: -1 });
        return docs.map(serializeDoc);
      }
      const data = readFileDB();
      let results = [...(data.blessings || [])];
      if (query.invitationId) results = results.filter(b => b.invitationId === query.invitationId);
      if (query.blessingTag) results = results.filter(b => b.blessingTag === query.blessingTag);
      return results.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    },
    create: async (doc) => {
      if (isMongoConnected) {
        const { _id, ...rest } = doc;
        return serializeDoc(await BlessingModel.create(rest));
      }
      const data = readFileDB();
      if (!data.blessings) data.blessings = [];
      const newDoc = {
        _id: doc._id || 'bls_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
        ...doc,
        createdAt: doc.createdAt || new Date().toISOString()
      };
      data.blessings.push(newDoc);
      writeFileDB(data);
      return newDoc;
    },
    deleteById: async (id) => {
      if (isMongoConnected) {
        if (!mongoose.Types.ObjectId.isValid(id)) return false;
        const res = await BlessingModel.findByIdAndDelete(id);
        return Boolean(res);
      }
      const data = readFileDB();
      if (!data.blessings) return false;
      const idx = data.blessings.findIndex(b => b._id === id || b.id === id);
      if (idx === -1) return false;
      data.blessings.splice(idx, 1);
      writeFileDB(data);
      return true;
    },
    count: async (query = {}) => {
      if (isMongoConnected) {
        return await BlessingModel.countDocuments(query);
      }
      const data = readFileDB();
      const list = data.blessings || [];
      if (!query || Object.keys(query).length === 0) return list.length;
      return list.filter(b => {
        for (let key in query) {
          if (b[key] !== query[key]) return false;
        }
        return true;
      }).length;
    },
    getLikeCount: async (invitationId) => {
      if (isMongoConnected) {
        let doc = null;
        if (invitationId && mongoose.Types.ObjectId.isValid(invitationId)) {
          doc = await InvitationModel.findById(invitationId);
        }
        if (!doc) doc = await InvitationModel.findOne({});
        return doc && typeof doc.blessingCount === 'number' ? doc.blessingCount : 0;
      }
      const data = readFileDB();
      const inv = data.invitations.find(i => i._id === invitationId || i.id === invitationId) || data.invitations[0];
      if (!inv) return 0;
      return typeof inv.blessingCount === 'number' ? inv.blessingCount : 0;
    },
    incrementLikeCount: async (invitationId) => {
      if (isMongoConnected) {
        let doc = null;
        if (invitationId && mongoose.Types.ObjectId.isValid(invitationId)) {
          doc = await InvitationModel.findByIdAndUpdate(
            invitationId,
            { $inc: { blessingCount: 1 } },
            { new: true }
          );
        }
        if (!doc) {
          const first = await InvitationModel.findOne({});
          if (!first) return 0;
          doc = await InvitationModel.findByIdAndUpdate(
            first._id,
            { $inc: { blessingCount: 1 } },
            { new: true }
          );
        }
        return doc?.blessingCount || 0;
      }
      const data = readFileDB();
      const idx = data.invitations.findIndex(i => i._id === invitationId || i.id === invitationId);
      const targetIdx = idx >= 0 ? idx : 0;
      if (!data.invitations[targetIdx]) return 0;
      const current = typeof data.invitations[targetIdx].blessingCount === 'number'
        ? data.invitations[targetIdx].blessingCount
        : 0;
      data.invitations[targetIdx].blessingCount = current + 1;
      data.invitations[targetIdx].updatedAt = new Date().toISOString();
      writeFileDB(data);
      return data.invitations[targetIdx].blessingCount;
    }
  }
};

module.exports = {
  connectDB,
  db
};

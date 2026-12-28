const bcrypt = require('bcryptjs');
const { db } = require('../config/db');

const DEFAULT_GANESH_PLAYLIST = [
  {
    id: 'royal-wedding-song',
    title: 'शाही विवाह गीत (मुख्य गीत)',
    subtitle: '♪ शुभ विवाह मंगल गीत ♪',
    url: '/audio/wedding-song.mp3'
  },
  {
    id: 'sukhkarta-dukhharta',
    title: 'सुखकर्ता दुखहर्ता (गणेश आरती)',
    subtitle: '♪ सुखकर्ता दुखहर्ता वार्ता विघ्नाची ♪',
    url: '/audio/sukhkarta-dukhharta-aarti.mp3'
  }
];

async function seedDatabase() {
  try {
    console.log('--- Initializing Royal Hindu Wedding Database Seed ---');

    const existingAdmin = await db.admins.findOne({ email: 'admin@royalwedding.com' });
    if (!existingAdmin) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('admin123', salt);

      await db.admins.create({
        name: 'Royal Wedding Administrator',
        email: 'admin@royalwedding.com',
        password: hashedPassword,
        role: 'superadmin'
      });
      console.log('✓ Default Admin created: admin@royalwedding.com (password: admin123)');
    } else {
      console.log('✓ Admin account verified');
    }

    const count = await db.invitations.count();
    if (count === 0) {
      console.log('Seeding Amit & Anjani Wedding Invitation...');

      const amitAnjaniInvitation = {
        slug: 'amit-weds-anjani',
        status: 'published',
        bride: {
          name: 'Anjani',
          nickname: '',
          photo: '/images/bride-enhanced.jpg',
          photoFrame: { x: 50, y: 15, zoom: 1 },
          intro: 'D/o. Guddi Devi & Late Munna Lal.',
          father: 'Late Munna Lal',
          mother: 'Guddi Devi',
          grandfather: '',
          grandmother: ''
        },
        groom: {
          name: 'Amit',
          nickname: '',
          photo: '/images/groom-enhanced.jpg',
          photoFrame: { x: 50, y: 15, zoom: 1 },
          intro: 'S/o. Usha Devi & Late Radhey Shyam.',
          father: 'Late Radhey Shyam',
          mother: 'Usha Devi',
          grandfather: '',
          grandmother: ''
        },
        weddingDetails: {
          date: '2027-01-28',
          time: 'Thursday • Wedding Ceremony',
          muhurat: 'Auspicious Wedding Muhurat',
          pheraTime: '',
          venueName: 'Nector Marriage Hall',
          venueAddress: 'Belwa Dari',
          city: 'Basti',
          state: 'Uttar Pradesh',
          googleMapsUrl: 'https://maps.google.com/?q=Nector+Marriage+Hall+Belwa+Dari+Basti+Uttar+Pradesh',
          contactNumber: '+918449197755',
          whatsappNumber: '+918077863627',
          contacts: [
            { name: 'परिवार संपर्क सूत्र', relation: 'सम्पर्क विवरण', phone: '+918449197755' },
            { name: 'परिवार संपर्क सूत्र', relation: 'सम्पर्क विवरण', phone: '+918077863627' }
          ],
          invitationMessage: 'परमपिता परमेश्वर एवं श्री आदिनाथ जी व श्री सुंधा माता जी की असीम कृपा से चि० अमित एवं आयु० अंजनि के पावन विवाह के मंगल अवसर पर आप सपरिवार पधारने हेतु सादर आमंत्रित हैं।',
          familyBlessingMessage: 'आपका स्नेहमय आगमन एवं शुभाशीर्वाद हमारे इस पावन उत्सव की शोभा बढ़ाएगा।',
          ganeshVandana: '|| Shree Adinathay Namah || • || Shree Sundha Matay Namah ||',
          tithi: '',
          nakshatra: '',
          religiousBlessing: '|| श्री गणेशाय नमः ||'
        },
        familyMembers: [
          'श्रीमती उषा देवी (माता)',
          'स्व. राधे श्याम (पिता)',
          'श्री रामलाल, श्री ग्यांदास',
          'श्री धर्मेन्द्र, श्री मिथलेश',
          'आशिष, पियुष',
          'एवं समस्त परिवार और मित्रगन'
        ],
        events: [
          {
            id: 'evt_1',
            title: 'Ganesh Puja & Haldi',
            date: '2027-01-27',
            time: '7:00 am Onwards',
            venue: 'Malitola, Gandhi Nagar',
            address: 'Basti, Uttar Pradesh',
            description: 'विघ्नहर्ता श्री गणेश जी का पूजन एवं मंगल हल्दी उत्सव।',
            iconType: 'ganesha',
            order: 1
          },
          {
            id: 'evt_2',
            title: 'Mehndi',
            date: '2027-01-27',
            time: '8:00 P.M Onwards',
            venue: 'Malitola, Gandhi Nagar',
            address: 'Basti, Uttar Pradesh',
            description: 'शगुन की मेंहदी एवं मधुर लोकगीत।',
            iconType: 'kalash',
            order: 2
          },
          {
            id: 'evt_3',
            title: 'Wedding',
            date: '2027-01-28',
            time: 'Thursday • Auspicious Ceremony',
            venue: 'Nector Marriage Hall',
            address: 'Belwa Dari, Basti, Uttar Pradesh',
            description: 'पाणिग्रहण संस्कार, वरमाला एवं सात फेरे।',
            iconType: 'fire',
            order: 3
          }
        ],
        gallery: [],
        blessingCount: 11,
        heroImage: '/images/couple-enhanced.jpg',
        couplePhoto: '/images/couple-enhanced.jpg',
        couplePhotoFrame: { x: 50, y: 15, zoom: 1 },
        themeSettings: {
          themeId: 'royal-maroon',
          language: 'hi',
          primaryColor: '#681C2D',
          secondaryColor: '#C5A15B',
          accentColor: '#FFF9EF',
          fontHeading: 'Cinzel',
          fontBody: 'Poppins',
          fontDecorative: 'Great Vibes',
          enableOpeningScreen: true,
          enableBackgroundMusic: true,
          enablePetalAnimation: true,
          musicUrl: '/audio/wedding-song.mp3',
          playlist: DEFAULT_GANESH_PLAYLIST,
          openingTitle: 'Wedding of Amit & Anjani',
          shloka: '|| Shree Adinathay Namah || • || Shree Sundha Matay Namah ||',
          openingSubtitle: 'Shree Ganeshaya Namah'
        }
      };

      const inv1 = await db.invitations.create(amitAnjaniInvitation);
      console.log('✓ Seeded dedicated wedding invitation:', inv1.slug);
    }
  } catch (error) {
    console.error('Database seeding error:', error);
  }
}

module.exports = seedDatabase;

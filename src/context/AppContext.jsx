import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

// Seed Data
const DEFAULT_USERS = [
  {
    id: 'adopter1',
    email: 'adopter@pawpatrol.org',
    password: 'password',
    name: 'Rahul Sharma',
    role: 'adopter',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
    contact: '+91 98765 43210',
    location: 'Mumbai, India'
  },
  {
    id: 'shelter1',
    email: 'shelter@pawpatrol.org',
    password: 'password',
    name: 'Happy Paws Shelter',
    role: 'shelter',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150',
    contact: '+91 99999 88888',
    location: 'Mumbai, India',
    lat: 19.0760,
    lng: 72.8777
  },
  {
    id: 'shelter2',
    email: 'shelter2@pawpatrol.org',
    password: 'password',
    name: 'Save Our Strays NGO',
    role: 'shelter',
    verified: false,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
    contact: '+91 91234 56789',
    location: 'Delhi, India',
    lat: 28.7041,
    lng: 77.1025
  },
  {
    id: 'admin1',
    email: 'admin@pawpatrol.org',
    password: 'password',
    name: 'PawPatrol Admin',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150'
  }
];

const DEFAULT_PETS = [
  {
    id: 'pet1',
    name: 'Simba',
    species: 'Dog',
    breed: 'Golden Retriever',
    age: '4 months',
    gender: 'Male',
    size: 'Medium',
    location: 'Mumbai, India',
    description: 'Simba was rescued from a busy intersection with a fractured hind leg. He is a playful, loving pup who is recovering beautifully and looking for a warm, caring forever home. He loves chasing squeaky toys and gets along famously with other dogs!',
    photo: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=600',
    status: 'Available',
    vaccinated: true,
    dewormed: true,
    spayed: false,
    ownerId: 'shelter1',
    emergency: true,
    urgentReason: 'Needs specialized post-op care & orthopedic sponsorship.',
    medicalInfo: 'Fractured hind leg currently in cast, recovering well. Up to date on puppy vaccinations.'
  },
  {
    id: 'pet2',
    name: 'Bella',
    species: 'Dog',
    breed: 'Indie/Mixed',
    age: '1 year',
    gender: 'Female',
    size: 'Medium',
    location: 'Mumbai, India',
    description: 'Bella is a gentle, sweet-natured Indie dog. She was found wandering in the rains as a puppy. Bella is incredibly loyal, excellent on a leash, and loves nothing more than belly rubs and long afternoon naps.',
    photo: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=600',
    status: 'Available',
    vaccinated: true,
    dewormed: true,
    spayed: true,
    ownerId: 'shelter1',
    emergency: false,
    medicalInfo: 'Fully vaccinated, dewormed, and spayed. Healthy and energetic.'
  },
  {
    id: 'pet3',
    name: 'Coco',
    species: 'Cat',
    breed: 'Persian',
    age: '3 years',
    gender: 'Male',
    size: 'Small',
    location: 'Delhi, India',
    description: 'Coco is a quiet and regal Persian cat who was surrendered when his owners moved abroad. He is a calm, independent boy who enjoys lounging by sunny windows and having his coat brushed. Best suited for a quiet, mature household.',
    photo: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=600',
    status: 'Available',
    vaccinated: true,
    dewormed: true,
    spayed: true,
    ownerId: 'shelter2',
    emergency: false,
    medicalInfo: 'Fully vaccinated. Needs regular daily grooming to prevent fur matting.'
  },
  {
    id: 'pet4',
    name: 'Luna',
    species: 'Cat',
    breed: 'Domestic Shorthair',
    age: '2 months',
    gender: 'Female',
    size: 'Small',
    location: 'Mumbai, India',
    description: 'Luna is a tiny, energetic kitten rescued from a cardboard box outside a temple. She is highly active, playful, and loves chasing paper balls. She is looking for an owner who has plenty of time to play and cuddle.',
    photo: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&q=80&w=600',
    status: 'Available',
    vaccinated: false,
    dewormed: true,
    spayed: false,
    ownerId: 'shelter1',
    emergency: false,
    medicalInfo: 'Dewormed and received first kitten vaccination. Needs booster shot in 3 weeks.'
  },
  {
    id: 'pet5',
    name: 'Sheru',
    species: 'Dog',
    breed: 'Indie/Mixed',
    age: '8 years',
    gender: 'Male',
    size: 'Large',
    location: 'Mumbai, India',
    description: 'Sheru is a senior dog who has spent most of his life on the streets. Despite a hard life, he is an absolute gentleman—extremely calm, quiet, and friendly. He has mild arthritis and is looking for a peaceful home where he can spend his golden years.',
    photo: 'https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=600',
    status: 'Available',
    vaccinated: true,
    dewormed: true,
    spayed: true,
    ownerId: 'shelter1',
    emergency: true,
    urgentReason: 'Senior dog with mild arthritis, needs a comfortable indoor home before monsoon.',
    medicalInfo: 'Fully vaccinated. Suffers from age-related mild osteoarthritis; takes daily joint supplements.'
  },
  {
    id: 'pet6',
    name: 'Milo',
    species: 'Rabbit',
    breed: 'Angora',
    age: '6 months',
    gender: 'Male',
    size: 'Small',
    location: 'Delhi, India',
    description: 'Milo is a soft, fluffy Angora rabbit who is extremely friendly. He loves fresh coriander, carrots, and running around in a safe, rabbit-proof room. He is litter-trained and very social with humans.',
    photo: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&q=80&w=600',
    status: 'Available',
    vaccinated: true,
    dewormed: true,
    spayed: false,
    ownerId: 'shelter2',
    emergency: false,
    medicalInfo: 'Vaccinated against RHDV. Healthy and active.'
  },
  {
    id: 'pet7',
    name: 'Kiwi',
    species: 'Bird',
    breed: 'Parakeet',
    age: '1 year',
    gender: 'Female',
    size: 'Small',
    location: 'Delhi, India',
    description: 'Kiwi is a chirpy green parakeet who loves singing along to music and playing with hanging toys. She is very active and needs a spacious cage with daily out-of-cage supervised flight time.',
    photo: 'https://images.unsplash.com/photo-1522850959076-58d7c244737a?auto=format&fit=crop&q=80&w=600',
    status: 'Available',
    vaccinated: false,
    dewormed: false,
    spayed: false,
    ownerId: 'shelter2',
    emergency: false,
    medicalInfo: 'Healthy bird, no active medical issues.'
  },
  {
    id: 'pet8',
    name: 'Rocky',
    species: 'Dog',
    breed: 'German Shepherd',
    age: '2 years',
    gender: 'Male',
    size: 'Large',
    location: 'Mumbai, India',
    description: 'Rocky is a stunning, high-energy German Shepherd. He is highly intelligent, eager to please, and knows basic obedience command. He requires a family experienced with active breeds who can provide him with plenty of exercise and mental stimulation.',
    photo: 'https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?auto=format&fit=crop&q=80&w=600',
    status: 'Adopted',
    vaccinated: true,
    dewormed: true,
    spayed: true,
    ownerId: 'shelter1',
    emergency: false,
    medicalInfo: 'Fully vaccinated, neutered, microchipped. Extremely healthy.'
  }
];

const DEFAULT_CAMPAIGNS = [
  {
    id: 'camp1',
    title: 'Emergency Surgery Fund for Simba',
    description: 'Simba was rescued with a fractured leg. We need funds for his orthopedic surgery, plate insertion, and subsequent physical rehabilitation.',
    target: 35000,
    raised: 28500,
    image: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&q=80&w=600',
    shelterId: 'shelter1'
  },
  {
    id: 'camp2',
    title: 'Winter Blanket & Food Drive',
    description: 'Help us stock up on high-quality pet food, blankets, and heating pads for our 120 rescue animals as temperatures drop.',
    target: 50000,
    raised: 12400,
    image: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&q=80&w=600',
    shelterId: 'shelter1'
  },
  {
    id: 'camp3',
    title: 'Shelter Expansion & Play Yard',
    description: 'We are expanding our shelter building to accommodate 30 more abandoned dogs and building a safe outdoor play/exercise enclosure.',
    target: 150000,
    raised: 82000,
    image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&q=80&w=600',
    shelterId: 'shelter2'
  }
];

const DEFAULT_RESCUES = [
  {
    id: 'resc1',
    reporterName: 'Amit Patel',
    reporterContact: '+91 98989 89898',
    species: 'Dog',
    breed: 'Street Breed',
    location: 'Near Bandra Station, Mumbai',
    lat: 19.0544,
    lng: 72.8402,
    description: 'A stray dog is shivering and limping heavily near Platform 1 exit. Appears to have an injured paw. Very friendly but afraid to walk.',
    photo: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&q=80&w=400',
    status: 'Reported',
    urgency: 'High',
    reportedAt: '2026-07-04T12:00:00Z',
    assignedShelterId: null
  },
  {
    id: 'resc2',
    reporterName: 'Sneha Deshmukh',
    reporterContact: '+91 88888 77777',
    species: 'Cat',
    breed: 'Kitten',
    location: 'Ghatkopar West, Mumbai',
    lat: 19.0864,
    lng: 72.9082,
    description: 'Three tiny kittens (around 2-3 weeks old) found abandoned in a wet cardboard box near a garbage bin. No mother cat around for several hours.',
    photo: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&q=80&w=400',
    status: 'Dispatched',
    urgency: 'Critical',
    reportedAt: '2026-07-04T15:30:00Z',
    assignedShelterId: 'shelter1'
  },
  {
    id: 'resc3',
    reporterName: 'Karan Malhotra',
    reporterContact: '+91 97777 66666',
    species: 'Bird',
    breed: 'Pigeon',
    location: 'Connaught Place, Delhi',
    lat: 28.6304,
    lng: 77.2177,
    description: 'Pigeon with a cut wing, unable to fly. Currently sitting in an alcove near Block E. Safe from traffic but vulnerable to stray cats.',
    photo: 'https://images.unsplash.com/photo-1452570053594-1b985d6ea890?auto=format&fit=crop&q=80&w=400',
    status: 'Rescued',
    urgency: 'Medium',
    reportedAt: '2026-07-03T10:00:00Z',
    assignedShelterId: 'shelter2'
  }
];

const DEFAULT_SUCCESS_STORIES = [
  {
    id: 'story1',
    author: 'Karan Sharma',
    petName: 'Rocky',
    petSpecies: 'Dog',
    image: 'https://images.unsplash.com/photo-1503256207526-0d5d80fa2f47?auto=format&fit=crop&q=80&w=600',
    content: 'Rocky was listed as an older pup who was energetic but highly anxious. After adopting him through PawPatrol, we worked with a trainer and gave him a safe space. Now, he is the most well-behaved, loving family protector we could have ever dreamed of! Adoption truly changes lives.',
    approved: true,
    date: '2026-06-15'
  },
  {
    id: 'story2',
    author: 'Anjali Desai',
    petName: 'Mimi',
    petSpecies: 'Cat',
    image: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&q=80&w=600',
    content: 'Mimi was rescued from a drain pipe and spent two months at Happy Paws Shelter. I saw her profile on PawPatrol, applied, and adopted her. Today, she is the absolute queen of our apartment, demanding chin scratches and warming our hearts every single day.',
    approved: true,
    date: '2026-06-28'
  }
];

const DEFAULT_CHATS = [
  { id: 'msg1', petId: 'pet1', senderId: 'adopter1', receiverId: 'shelter1', message: 'Hello! I am very interested in adopting Simba. Is it possible to visit him this weekend?', timestamp: '2026-07-04T10:00:00Z' },
  { id: 'msg2', petId: 'pet1', senderId: 'shelter1', receiverId: 'adopter1', message: 'Hi Rahul! Yes, absolutely. Simba is at our Bandra facility. We are open for visits from 11 AM to 5 PM. Have you submitted the application form?', timestamp: '2026-07-04T10:15:00Z' },
  { id: 'msg3', petId: 'pet1', senderId: 'adopter1', receiverId: 'shelter1', message: 'Yes, just completed it. Looking forward to meeting him!', timestamp: '2026-07-04T10:20:00Z' }
];

const DEFAULT_APPLICATIONS = [
  {
    id: 'app1',
    petId: 'pet1',
    petName: 'Simba',
    petPhoto: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=200',
    adopterId: 'adopter1',
    adopterName: 'Rahul Sharma',
    adopterEmail: 'adopter@pawpatrol.org',
    shelterId: 'shelter1',
    status: 'Pending',
    submittedAt: '2026-07-04T10:20:00Z',
    housingType: 'Apartment',
    hasYard: 'No',
    petExperience: 'Had a Labrador for 12 years in the past.',
    familySize: '3',
    notes: 'We are ready to provide Simba the care and medication he needs for his leg recovery.'
  }
];

const DEFAULT_NOTIFICATIONS = [
  { id: 'notif1', userId: 'shelter1', title: 'New Adoption Application', message: 'Rahul Sharma submitted an application for Simba.', type: 'application', read: false, createdAt: '2026-07-04T10:20:00Z' },
  { id: 'notif2', userId: 'adopter1', title: 'Welcome to PawPatrol!', message: 'Thank you for joining our community. Start exploring pets and saving lives.', type: 'general', read: false, createdAt: '2026-07-04T09:00:00Z' }
];

export const AppProvider = ({ children }) => {
  // Helper to load from localStorage or fallback
  const getLocalStorage = (key, fallback) => {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : fallback;
    } catch (e) {
      console.error(`Failed to load ${key} from localStorage`, e);
      return fallback;
    }
  };

  // State Definitions
  const [users, setUsers] = useState(() => getLocalStorage('pawpatrol_users', DEFAULT_USERS));
  const [currentUser, setCurrentUser] = useState(() => getLocalStorage('pawpatrol_current_user', null));
  const [pets, setPets] = useState(() => getLocalStorage('pawpatrol_pets', DEFAULT_PETS));
  const [campaigns, setCampaigns] = useState(() => getLocalStorage('pawpatrol_campaigns', DEFAULT_CAMPAIGNS));
  const [rescues, setRescues] = useState(() => getLocalStorage('pawpatrol_rescues', DEFAULT_RESCUES));
  const [successStories, setSuccessStories] = useState(() => getLocalStorage('pawpatrol_stories', DEFAULT_SUCCESS_STORIES));
  const [chats, setChats] = useState(() => getLocalStorage('pawpatrol_chats', DEFAULT_CHATS));
  const [applications, setApplications] = useState(() => getLocalStorage('pawpatrol_applications', DEFAULT_APPLICATIONS));
  const [notifications, setNotifications] = useState(() => getLocalStorage('pawpatrol_notifications', DEFAULT_NOTIFICATIONS));
  const [favorites, setFavorites] = useState(() => getLocalStorage('pawpatrol_favorites', []));
  const [theme, setTheme] = useState(() => getLocalStorage('pawpatrol_theme', 'light'));

  // Sync state with localStorage on changes
  useEffect(() => { localStorage.setItem('pawpatrol_users', JSON.stringify(users)); }, [users]);
  useEffect(() => { localStorage.setItem('pawpatrol_current_user', JSON.stringify(currentUser)); }, [currentUser]);
  useEffect(() => { localStorage.setItem('pawpatrol_pets', JSON.stringify(pets)); }, [pets]);
  useEffect(() => { localStorage.setItem('pawpatrol_campaigns', JSON.stringify(campaigns)); }, [campaigns]);
  useEffect(() => { localStorage.setItem('pawpatrol_rescues', JSON.stringify(rescues)); }, [rescues]);
  useEffect(() => { localStorage.setItem('pawpatrol_stories', JSON.stringify(successStories)); }, [successStories]);
  useEffect(() => { localStorage.setItem('pawpatrol_chats', JSON.stringify(chats)); }, [chats]);
  useEffect(() => { localStorage.setItem('pawpatrol_applications', JSON.stringify(applications)); }, [applications]);
  useEffect(() => { localStorage.setItem('pawpatrol_notifications', JSON.stringify(notifications)); }, [notifications]);
  useEffect(() => { localStorage.setItem('pawpatrol_favorites', JSON.stringify(favorites)); }, [favorites]);
  useEffect(() => { localStorage.setItem('pawpatrol_theme', JSON.stringify(theme)); }, [theme]);

  // Auth Operations
  const login = (email, password) => {
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (user) {
      setCurrentUser(user);
      addNotification(user.id, 'Logged In Successfully', `Welcome back, ${user.name}!`, 'general');
      return { success: true, user };
    }
    return { success: false, message: 'Invalid email or password.' };
  };

  const register = (name, email, password, role, contact = '', location = '', lat = null, lng = null) => {
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, message: 'Email already registered.' };
    }
    const newUser = {
      id: `user_${Date.now()}`,
      name,
      email,
      password,
      role,
      avatar: `https://images.unsplash.com/photo-${role === 'shelter' ? '1580489944761-15a19d654956' : '1535713875002-d1d0cf377fde'}?auto=format&fit=crop&q=80&w=150`,
      contact,
      location,
      ...(role === 'shelter' ? { verified: false, lat: lat || 19.0760, lng: lng || 72.8777 } : {})
    };
    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    addNotification(newUser.id, 'Welcome to PawPatrol!', 'Registration completed successfully.', 'general');
    return { success: true, user: newUser };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const updateProfile = (updatedFields) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, ...updatedFields };
    setCurrentUser(updatedUser);
    setUsers(prev => prev.map(u => u.id === currentUser.id ? updatedUser : u));
    addNotification(currentUser.id, 'Profile Updated', 'Your profile details have been successfully updated.', 'general');
  };

  // Pet Management Operations
  const addPet = (petData) => {
    const newPet = {
      id: `pet_${Date.now()}`,
      status: 'Available',
      ownerId: currentUser?.id || 'shelter1',
      location: currentUser?.location || 'Mumbai, India',
      emergency: petData.emergency || false,
      urgentReason: petData.urgentReason || '',
      vaccinated: petData.vaccinated || false,
      dewormed: petData.dewormed || false,
      spayed: petData.spayed || false,
      ...petData
    };
    setPets(prev => [newPet, ...prev]);

    // Send notifications to admins/users for emergency additions
    if (newPet.emergency) {
      users.forEach(u => {
        if (u.id !== currentUser?.id) {
          addNotification(u.id, '🚨 Emergency Adoption Alert', `${newPet.name} the ${newPet.breed} needs urgent adoption: ${newPet.urgentReason}`, 'emergency');
        }
      });
    }
  };

  const updatePet = (petId, petData) => {
    setPets(prev => prev.map(p => p.id === petId ? { ...p, ...petData } : p));
  };

  const deletePet = (petId) => {
    setPets(prev => prev.filter(p => p.id !== petId));
  };

  const toggleFavorite = (petId) => {
    setFavorites(prev => 
      prev.includes(petId) ? prev.filter(id => id !== petId) : [...prev, petId]
    );
  };

  // Applications
  const submitApplication = (appData) => {
    const pet = pets.find(p => p.id === appData.petId);
    const newApp = {
      id: `app_${Date.now()}`,
      adopterId: currentUser?.id || 'adopter1',
      adopterName: currentUser?.name || 'Rahul Sharma',
      adopterEmail: currentUser?.email || 'adopter@pawpatrol.org',
      petName: pet?.name || 'Unknown Pet',
      petPhoto: pet?.photo || '',
      shelterId: pet?.ownerId || 'shelter1',
      status: 'Pending',
      submittedAt: new Date().toISOString(),
      ...appData
    };
    setApplications(prev => [newApp, ...prev]);
    // Notify shelter
    addNotification(newApp.shelterId, 'New Adoption Application', `${newApp.adopterName} applied for ${newApp.petName}.`, 'application');
  };

  const updateApplicationStatus = (appId, newStatus) => {
    setApplications(prev => prev.map(app => {
      if (app.id === appId) {
        // Notify adopter
        addNotification(app.adopterId, 'Application Update', `Your application for ${app.petName} has been updated to: ${newStatus}`, 'application');
        
        // If approved and status is set to Adopted, update pet status
        if (newStatus === 'Adopted') {
          updatePet(app.petId, { status: 'Adopted' });
        }
        return { ...app, status: newStatus };
      }
      return app;
    }));
  };

  // Rescue Requests
  const reportRescue = (rescueData) => {
    const newRescue = {
      id: `resc_${Date.now()}`,
      reporterName: rescueData.reporterName || currentUser?.name || 'Anonymous',
      reporterContact: rescueData.reporterContact || currentUser?.contact || 'N/A',
      status: 'Reported',
      reportedAt: new Date().toISOString(),
      lat: rescueData.lat || (19.0760 + (Math.random() - 0.5) * 0.1), // Mock variance around center
      lng: rescueData.lng || (72.8777 + (Math.random() - 0.5) * 0.1),
      assignedShelterId: null,
      ...rescueData
    };
    setRescues(prev => [newRescue, ...prev]);

    // Notify shelters and admins
    users.forEach(u => {
      if (u.role === 'shelter' || u.role === 'admin') {
        addNotification(u.id, '📌 New Rescue Request', `A stray ${newRescue.species} is reported in distress at ${newRescue.location}.`, 'rescue');
      }
    });
  };

  const updateRescueStatus = (rescueId, newStatus, shelterId = null) => {
    setRescues(prev => prev.map(r => {
      if (r.id === rescueId) {
        const update = { ...r, status: newStatus };
        if (shelterId) {
          update.assignedShelterId = shelterId;
        }
        return update;
      }
      return r;
    }));
  };

  // Donations
  const makeDonation = (amount, campaignId = null, message = '', isMonthly = false) => {
    const newDonation = {
      id: `don_${Date.now()}`,
      campaignId,
      donorName: currentUser?.name || 'Anonymous Donor',
      amount: Number(amount),
      date: new Date().toISOString(),
      message,
      type: isMonthly ? 'Monthly Sponsorship' : 'One-off'
    };

    if (campaignId) {
      setCampaigns(prev => prev.map(c => {
        if (c.id === campaignId) {
          const raised = c.raised + Number(amount);
          // Notify shelter hosting campaign
          addNotification(c.shelterId, 'Campaign Donation Received', `Someone donated ₹${amount} to "${c.title}"!`, 'general');
          return { ...c, raised };
        }
        return c;
      }));
    } else {
      // General platform support, notify admin
      users.forEach(u => {
        if (u.role === 'admin') {
          addNotification(u.id, 'General Donation Received', `A general donation of ₹${amount} was received from ${newDonation.donorName}.`, 'general');
        }
      });
    }

    addNotification(currentUser?.id || 'adopter1', 'Thank You!', `We have received your donation of ₹${amount}. Your support saves lives.`, 'general');
  };

  // Chat/Messaging
  const sendChatMessage = (petId, receiverId, messageText) => {
    if (!currentUser) return;
    const newMsg = {
      id: `msg_${Date.now()}`,
      petId,
      senderId: currentUser.id,
      receiverId,
      message: messageText,
      timestamp: new Date().toISOString()
    };
    setChats(prev => [...prev, newMsg]);

    // Trigger mock automatic response for demo convenience if message is to a shelter and they are offline/mock
    const receiver = users.find(u => u.id === receiverId);
    if (receiver && receiver.role === 'shelter') {
      setTimeout(() => {
        const autoReply = {
          id: `msg_${Date.now() + 1}`,
          petId,
          senderId: receiverId,
          receiverId: currentUser.id,
          message: `Thank you for your message! This is an automated response from ${receiver.name}. We have received your query regarding our listed pet and will get back to you shortly. You can also file an adoption form directly from the pet profile!`,
          timestamp: new Date().toISOString()
        };
        setChats(prev => [...prev, autoReply]);
        addNotification(currentUser.id, 'New Message Received', `${receiver.name} sent you a message.`, 'chat');
      }, 3000);
    }
  };

  // Shelter Verification
  const verifyShelter = (shelterId, status) => {
    setUsers(prev => prev.map(u => {
      if (u.id === shelterId) {
        addNotification(shelterId, 'Verification Status Update', `Your shelter has been ${status ? 'VERIFIED' : 'UNVERIFIED'} by the administrator.`, 'general');
        return { ...u, verified: status };
      }
      return u;
    }));
  };

  // Success Story submissions
  const submitSuccessStory = (storyData) => {
    const newStory = {
      id: `story_${Date.now()}`,
      author: currentUser?.name || 'Adoptive Parent',
      petName: storyData.petName,
      petSpecies: storyData.petSpecies || 'Pet',
      image: storyData.image || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=600',
      content: storyData.content,
      approved: false, // Needs admin approval
      date: new Date().toISOString().split('T')[0]
    };
    setSuccessStories(prev => [newStory, ...prev]);
    // Notify admin
    users.forEach(u => {
      if (u.role === 'admin') {
        addNotification(u.id, 'New Success Story Submitted', `${newStory.author} submitted a success story for ${newStory.petName}.`, 'general');
      }
    });
  };

  const approveSuccessStory = (storyId) => {
    setSuccessStories(prev => prev.map(s => s.id === storyId ? { ...s, approved: true } : s));
  };

  // Notifications
  const addNotification = (userId, title, message, type) => {
    if (!userId) return;
    const newNotif = {
      id: `notif_${Date.now() + Math.random()}`,
      userId,
      title,
      message,
      type,
      read: false,
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationRead = (notifId) => {
    setNotifications(prev => prev.map(n => n.id === notifId ? { ...n, read: true } : n));
  };

  const clearNotifications = () => {
    if (!currentUser) return;
    setNotifications(prev => prev.filter(n => n.userId !== currentUser.id));
  };

  return (
    <AppContext.Provider
      value={{
        users,
        currentUser,
        pets,
        campaigns,
        rescues,
        successStories,
        chats,
        applications,
        notifications,
        favorites,
        theme,
        setTheme,
        login,
        register,
        logout,
        updateProfile,
        addPet,
        updatePet,
        deletePet,
        toggleFavorite,
        submitApplication,
        updateApplicationStatus,
        reportRescue,
        updateRescueStatus,
        makeDonation,
        sendChatMessage,
        verifyShelter,
        submitSuccessStory,
        approveSuccessStory,
        addNotification,
        markNotificationRead,
        clearNotifications
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

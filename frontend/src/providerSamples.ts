export type DirectoryDoctor = {
  id: string
  name: string
  role: 'doctor' | 'nurse'
  specialty: string
  fee: number
  facility: string
  location: 'Harare' | 'Bulawayo'
  languages: string[]
  experience: number
  qualifications: string[]
  bio: string
  photo: string
  sample: true
}

const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`

// Explicitly synthetic sample profiles used to reproduce the supplied directory reference.
export const sampleDoctors: DirectoryDoctor[] = [
  { id:'sample-tendai-moyo', name:'Dr. Tendai Moyo', role:'doctor', specialty:'General Practice', fee:30, facility:'Smart Clinic Medical Centre', location:'Harare', languages:['English','Shona'], experience:10, qualifications:['MBChB','Primary Care Medicine'], bio:'General practitioner focused on preventive medicine, routine consultations and long-term patient care.', photo:photo('photo-1612349317150-e413f6a5b16d'), sample:true },
  { id:'sample-rutendo-chikowore', name:'Rutendo Chikowore', role:'doctor', specialty:'Paediatrics', fee:30, facility:"Smart Clinic Children's Clinic", location:'Harare', languages:['English','Shona'], experience:7, qualifications:['MBChB','MMed Paediatrics'], bio:'Paediatric doctor providing child health reviews, developmental assessments and management of common childhood illnesses.', photo:photo('photo-1559839734-2b71ea197ec2'), sample:true },
  { id:'sample-tinashe-ncube', name:'Tinashe Ncube', role:'doctor', specialty:'Cardiology', fee:40, facility:'Smart Clinic Heart Clinic', location:'Bulawayo', languages:['English','Ndebele'], experience:12, qualifications:['MBChB','MMed'], bio:'Cardiology-focused physician supporting assessment and management of cardiovascular conditions.', photo:photo('photo-1622253692010-333f2da6031d'), sample:true },
  { id:'sample-nyasha-mupfumi', name:'Dr. Nyasha Mupfumi', role:'doctor', specialty:'Dermatology', fee:35, facility:'Smart Clinic Skin Clinic', location:'Harare', languages:['English','Shona'], experience:6, qualifications:['MBChB','Dermatology'], bio:'Dermatology practitioner focused on assessment and treatment of common skin and nail conditions.', photo:photo('photo-1594824476967-48c8b964273f'), sample:true },
  { id:'sample-farai-dube', name:'Dr. Farai Dube', role:'doctor', specialty:'Orthopaedics', fee:25, facility:'Smart Clinic Orthopaedic Centre', location:'Bulawayo', languages:['English','Ndebele'], experience:10, qualifications:['MBChB','Orthopaedic Surgery'], bio:'Orthopaedic practitioner supporting patients with musculoskeletal injuries, joint problems and follow-up care.', photo:photo('photo-1612531386530-97286d97c2d2'), sample:true },
  { id:'sample-tariro-maposa', name:'Dr. Tariro Maposa', role:'doctor', specialty:'Obstetrics & Gynaecology', fee:35, facility:"Smart Clinic Women's Health Centre", location:'Harare', languages:['English','Shona'], experience:11, qualifications:['MBChB','MMed Obstetrics & Gynaecology'], bio:'Women’s health practitioner providing gynaecological consultations and antenatal care.', photo:photo('photo-1582750433449-648ed127bb54'), sample:true },
  { id:'sample-melody-tom', name:'Melody Tom', role:'doctor', specialty:'General Practice', fee:25, facility:'Smart Clinic Medical Centre', location:'Harare', languages:['English'], experience:13, qualifications:['MBChB','Primary Care Medicine'], bio:'General practitioner focused on preventive care, routine consultations and long-term patient support.', photo:photo('photo-1537368910025-700350fe46c7'), sample:true },
  { id:'sample-lisa-dav', name:'Lisa Dav', role:'doctor', specialty:'Paediatrics', fee:20, facility:"Smart Clinic Children's Clinic", location:'Harare', languages:['English'], experience:45, qualifications:['MBChB','MMed Paediatrics'], bio:'Paediatric doctor providing routine child health care, growth monitoring and management of common childhood illnesses.', photo:photo('photo-1594824476967-48c8b964273f'), sample:true },
]

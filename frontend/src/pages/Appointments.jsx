import { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar, Clock, Video, FileText, CheckCircle2, ChevronRight, Activity, MapPin, UserPlus, X, Bell } from 'lucide-react';

const DOCTORS_LIST = [
  {
    id: 101,
    name: "Dr. Sarah Miller",
    specialty: "Cardiologist",
    daysAvailable: "Monday, Wednesday, Friday",
    nextSlot: "10:00 AM",
    status: "Available",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    id: 102,
    name: "Dr. James Chen",
    specialty: "General Physician",
    daysAvailable: "Tuesday, Thursday",
    nextSlot: "02:30 PM",
    status: "Available",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    id: 103,
    name: "Dr. Priya Sharma",
    specialty: "Dermatologist",
    daysAvailable: "Monday, Saturday",
    nextSlot: "11:30 AM",
    status: "Available",
    image: "https://images.unsplash.com/photo-1594824416757-b08e332a4ea9?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    id: 104,
    name: "Dr. Rahul Verma",
    specialty: "Neurologist",
    daysAvailable: "Wednesday, Friday",
    nextSlot: "04:00 PM",
    status: "Not Available Today",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    id: 105,
    name: "Dr. Anita Kapoor",
    specialty: "Pediatrician",
    daysAvailable: "Monday to Friday",
    nextSlot: "09:30 AM",
    status: "Available",
    image: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=200&h=200"
  }
];

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  
  // Notification State
  const [reminder, setReminder] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    patientName: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    type: 'Video Consultation',
    reason: ''
  });

  useEffect(() => {
    // Simulated fetch of appointments
    setTimeout(() => {
      setAppointments([
        {
          id: 1,
          doctorName: "Dr. Sarah Miller",
          specialty: "Cardiologist",
          date: new Date().toISOString().split('T')[0], // Today! Format YYYY-MM-DD
          time: "10:00 AM",
          type: "Video Consultation",
          status: "Upcoming",
          isToday: true,
          image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200&h=200"
        },
        {
          id: 2,
          doctorName: "Dr. James Chen",
          specialty: "General Physician",
          date: "2023-10-15", // Some past date
          time: "02:30 PM",
          type: "In-Person Clinic",
          status: "Completed",
          isToday: false,
          image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200&h=200"
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const upcoming = appointments.filter(a => a.status === 'Upcoming');

  const openBookingModal = (doctor) => {
    setSelectedDoctor(doctor);
    setFormData({ ...formData, time: doctor.nextSlot }); // pre-fill the next slot
    setIsModalOpen(true);
    setBookingSuccess(false);
  };

  const closeBookingModal = () => {
    setIsModalOpen(false);
    setSelectedDoctor(null);
    setFormData({
      patientName: '', phone: '', email: '', date: '', time: '', type: 'Video Consultation', reason: ''
    });
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    
    // Create new appointment
    const newAppointment = {
      id: Date.now(),
      doctorName: selectedDoctor.name,
      specialty: selectedDoctor.specialty,
      date: formData.date,
      time: formData.time,
      type: formData.type,
      status: "Upcoming",
      isToday: formData.date === new Date().toISOString().split('T')[0],
      image: selectedDoctor.image
    };

    // Update appointments list dynamically
    setAppointments(prev => [newAppointment, ...prev]);
    
    // Trigger Success State
    setBookingSuccess(true);
    
    // Create logic for reminder notification Toast
    const reminderMsg = `Appointment confirmed with ${selectedDoctor.name} on ${formData.date} at ${formData.time}.`;
    setReminder(reminderMsg);

    // POST Reminder directly to the backend Reminders API
    try {
      await axios.post('http://localhost:5000/api/reminders', {
        title: `Appointment: ${selectedDoctor.name}`,
        type: 'Appointment',
        time: formData.time, // Usually reminders just take a time string right now
        frequency: formData.date // Reusing frequency DB field to store the date simply for this hack
      }, { withCredentials: true });
    } catch (err) {
      console.error("Failed to push reminder to backend API: ", err);
    }

    // Auto close modal after seeing success message
    setTimeout(() => {
      closeBookingModal();
    }, 2500);
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-teal-200 border-t-teal-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto pb-12 animate-fade-in space-y-10 relative">
      
      {/* Dynamic Global Reminder Toast (Mocking dashboard notification) */}
      {reminder && (
        <div className="fixed top-24 right-8 z-50 animate-slide-in-right bg-white dark:bg-slate-800 border-l-4 border-blue-500 rounded-xl shadow-2xl p-4 flex items-start gap-4 max-w-sm">
          <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-full text-blue-600 dark:text-blue-400">
            <Bell className="w-5 h-5 animate-bounce" />
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-slate-800 dark:text-white text-sm">Appointment Reminder Set</h4>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 leading-snug">{reminder}</p>
          </div>
          <button onClick={() => setReminder(null)} className="text-slate-400 hover:text-slate-600">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center mb-2">
          <div className="w-2 h-8 bg-teal-500 rounded-full mr-3"></div>
          Appointments
        </h1>
        <p className="text-slate-600 dark:text-slate-400 ml-5 text-lg">Manage your consultations and book new doctors.</p>
      </div>

      {/* Upcoming Consultations */}
      {upcoming.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200">Upcoming Consultations</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {upcoming.map(apt => (
              <div key={apt.id} className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:shadow-teal-500/10 border border-slate-100 dark:border-slate-700 transition-all duration-300">
                <div className="flex flex-col sm:flex-row gap-5">
                  <div className="relative">
                    <img src={apt.image} alt={apt.doctorName} className="w-20 h-20 rounded-2xl object-cover shadow-sm" />
                    {apt.isToday && (
                      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full border-2 border-white dark:border-slate-800 animate-pulse">
                        TODAY
                      </span>
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">{apt.doctorName}</h3>
                        <p className="text-teal-600 dark:text-teal-400 font-medium text-sm">{apt.specialty}</p>
                      </div>
                    </div>
                    
                    <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                      <span className="flex items-center text-slate-700 dark:text-slate-300 font-medium">
                        <Calendar className="w-4 h-4 mr-2 text-teal-500" /> {apt.date}
                      </span>
                      <span className="flex items-center text-slate-700 dark:text-slate-300 font-medium">
                        <Clock className="w-4 h-4 mr-2 text-blue-500" /> {apt.time}
                      </span>
                      <span className="flex items-center text-slate-700 dark:text-slate-300">
                        {apt.type.includes('Video') ? <Video className="w-4 h-4 mr-2 text-purple-500" /> : <MapPin className="w-4 h-4 mr-2 text-rose-500" />}
                        {apt.type}
                      </span>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-3">
                      {apt.isToday && (
                        <button className="flex-1 sm:flex-none bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center transition-colors shadow-sm shadow-teal-500/30">
                          <Video className="w-4 h-4 mr-2" /> Join Call
                        </button>
                      )}
                      <button className="flex-1 sm:flex-none px-5 py-2.5 border border-slate-200 dark:border-slate-600 rounded-xl text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors">
                        Reschedule
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Book a Doctor Section */}
      <div className="space-y-6 pt-4">
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200 flex justify-between items-center border-t border-slate-200 dark:border-slate-800 pt-8">
          Available Doctors for Booking
          <button className="text-sm font-medium text-teal-600 hover:text-teal-700 flex items-center">
            View All <ChevronRight className="w-4 h-4 ml-1" />
          </button>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DOCTORS_LIST.map((doc) => (
            <div key={doc.id} className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 border border-slate-100 dark:border-slate-700 transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">
              
              <div className="flex items-start gap-4 mb-4">
                <img src={doc.image} alt={doc.name} className="w-16 h-16 rounded-2xl object-cover shadow-sm transition-transform" />
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white leading-tight">{doc.name}</h3>
                  <p className="text-blue-600 dark:text-blue-400 font-medium text-sm mb-2">{doc.specialty}</p>
                  
                  {doc.status === 'Available' ? (
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border border-green-200 dark:border-green-800/50">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5 animate-pulse"></div>
                      Available
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border border-red-200 dark:border-red-800/50">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-500 mr-1.5"></div>
                      Not Available Today
                    </span>
                  )}
                </div>
              </div>
              
              <div className="space-y-2 mb-6 flex-grow">
                <p className="text-sm text-slate-600 dark:text-slate-400 flex items-center">
                  <Calendar className="w-4 h-4 mr-2 text-slate-400" />
                  <span className="font-medium text-slate-700 dark:text-slate-300 mr-1">Days:</span> {doc.daysAvailable}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400 flex items-center">
                  <Clock className="w-4 h-4 mr-2 text-slate-400" />
                  <span className="font-medium text-slate-700 dark:text-slate-300 mr-1">Next Slot:</span> {doc.nextSlot}
                </p>
              </div>
              
              <button 
                onClick={() => openBookingModal(doc)}
                className={`w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center transition-colors ${
                  doc.status === 'Available' 
                    ? 'bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white dark:bg-blue-900/20 dark:text-blue-400 dark:hover:bg-blue-600 dark:hover:text-white border border-blue-200 dark:border-blue-800/50 shadow-sm' 
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed dark:bg-slate-800 dark:border-slate-700'
                }`}
                disabled={doc.status !== 'Available'}
              >
                <UserPlus className="w-4 h-4 mr-2" />
                Book Appointment
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Appointment Booking Modal */}
      {isModalOpen && selectedDoctor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-[2rem] shadow-2xl overflow-hidden relative">
            
            {/* Modal Header */}
            <div className={`p-6 bg-gradient-to-r ${bookingSuccess ? 'from-green-500 to-emerald-500' : 'from-blue-600 to-teal-600'} flex justify-between items-center transition-colors duration-500`}>
              <h3 className="text-xl font-bold text-white flex items-center">
                {bookingSuccess ? (
                  <><CheckCircle2 className="w-6 h-6 mr-2" /> Appointment Confirmed!</>
                ) : (
                  <><Calendar className="w-6 h-6 mr-2" /> Book Appointment</>
                )}
              </h3>
              {!bookingSuccess && (
                <button onClick={closeBookingModal} className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors">
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Modal Body */}
            {bookingSuccess ? (
              <div className="p-10 flex flex-col items-center justify-center text-center animate-slide-up">
                <div className="w-20 h-20 bg-green-50 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-10 h-10 text-green-500" />
                </div>
                <h4 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">Success!</h4>
                <p className="text-slate-600 dark:text-slate-400 font-medium max-w-xs">
                  Your appointment with <span className="text-slate-900 dark:text-white font-bold">{selectedDoctor.name}</span> has been confirmed. A reminder has been added to your dashboard.
                </p>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
                
                {/* Selected Doctor Summary */}
                <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <img src={selectedDoctor.image} alt="doc" className="w-12 h-12 rounded-full object-cover shadow-sm" />
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-200">{selectedDoctor.name}</h4>
                    <p className="text-sm text-teal-600 dark:text-teal-400">{selectedDoctor.specialty}</p>
                  </div>
                </div>

                {/* Patient Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Patient Name</label>
                    <input required type="text" name="patientName" value={formData.patientName} onChange={handleInputChange} className="w-full bg-slate-50 dark:bg-slate-800 border box-border focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 outline-none text-slate-800 dark:text-slate-200" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Phone Number</label>
                    <input required type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full bg-slate-50 dark:bg-slate-800 border box-border focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 outline-none text-slate-800 dark:text-slate-200" placeholder="+1 (555) 000-0000" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Date</label>
                    <input required type="date" name="date" value={formData.date} onChange={handleInputChange} className="w-full bg-slate-50 dark:bg-slate-800 border box-border focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 outline-none text-slate-800 dark:text-slate-200" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Time</label>
                    <select required name="time" value={formData.time} onChange={handleInputChange} className="w-full bg-slate-50 dark:bg-slate-800 border box-border focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 outline-none text-slate-800 dark:text-slate-200">
                      <option value="09:00 AM">09:00 AM</option>
                      <option value="10:00 AM">10:00 AM</option>
                      <option value="11:30 AM">11:30 AM</option>
                      <option value="02:30 PM">02:30 PM</option>
                      <option value="04:00 PM">04:00 PM</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Consultation Type</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button type="button" onClick={() => setFormData({...formData, type: 'Video Consultation'})} className={`py-2 px-3 rounded-xl border font-semibold text-sm flex items-center justify-center transition-colors ${formData.type === 'Video Consultation' ? 'bg-purple-50 border-purple-500 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'}`}>
                      <Video className="w-4 h-4 mr-2" /> Video Call
                    </button>
                    <button type="button" onClick={() => setFormData({...formData, type: 'In-Person Clinic'})} className={`py-2 px-3 rounded-xl border font-semibold text-sm flex items-center justify-center transition-colors ${formData.type === 'In-Person Clinic' ? 'bg-rose-50 border-rose-500 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'}`}>
                      <MapPin className="w-4 h-4 mr-2" /> In-person
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Reason for Visit</label>
                  <textarea required name="reason" value={formData.reason} onChange={handleInputChange} rows={2} className="w-full bg-slate-50 dark:bg-slate-800 border box-border focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 outline-none text-slate-800 dark:text-slate-200 resize-none h-20" placeholder="Briefly describe your symptoms..."></textarea>
                </div>

                {/* Submit Action */}
                <div className="pt-2">
                  <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-3.5 font-bold shadow-lg shadow-blue-500/30 transition-all hover:-translate-y-0.5 max-sm:text-sm">
                    Confirm Appointment
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import {
  Quote,
  MapPin,
  Calendar,
  Plus,
  X,
  Heart,
  Users,
  Star,
  XCircle,
  Share2,
  MessageCircle,
  BookOpen
} from "lucide-react";
import Footer from "../../components/Footer";
import Header from "../../components/Header";

const CommunityPage = () => {
  const [stories, setStories] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    file: null,
  });
  const [loading, setLoading] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [successMessage, setSuccessMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const navigate = useNavigate()

  // Fetch approved stories
  useEffect(() => {
    const fetchStories = async () => {
      try {
        const res = await axios.get(`${backendUrl}/stories/approved`);
        setStories(res.data.stories || res.data || []);
      } catch (err) {
        console.error("Error fetching stories:", err);
        setStories([]);
      }
    };
    fetchStories();
  }, [backendUrl]);

  // Handle form inputs
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  // Submit story
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = new FormData();
      data.append("title", formData.title);
      data.append("description", formData.description);
      if (formData.file) data.append("file", formData.file);

      await axios.post(`${backendUrl}/stories/submit`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${localStorage.getItem("seekerToken")}`,
        },
      });

      setSuccessMessage("Story submitted successfully and is pending approval!")
      setFormData({ title: "", description: "", file: null });
      setShowForm(false);
    } catch (err) {
      console.error("Error submitting story:", err.status);
      if (err.status === 401) {
        setErrorMessage("Authorization Failed Please Login First")
        setShowForm(false);
       setTimeout(() => {
         navigate('/seeker/login')
       }, 5000);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* Hero Section with Header Overlay */}
      <section className="relative  h-[415px] lg:h-[400px] bg-cover bg-center bg-no-repeat">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/easy.jpg')" }}
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50" />
        
        {/* Header positioned on top */}
        <div className="relative z-20">
          <Header />
        </div>
        
        {/* Hero Content */}
        <div className="relative z-10 flex items-center justify-center h-full px-4">
          <div className="text-center text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Sacred Journeys</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
              Where dreams meet destiny — discover the transformative power of compassion through the voices of pilgrims whose lives were forever changed by your generosity.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stories of Hope & Faith Section */}
        <section className="py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Voices of Transformation
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Every act of generosity creates ripples of hope that span continents. Here, witness the profound impact of your compassion through the authentic voices of those whose spiritual dreams became reality through the kindness of strangers who chose to give.
            </p>
          </div>

          {/* Real Stories Section */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 md:p-12 mb-16">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              {/* Left side - Content */}
              <div className="lg:w-2/3">
                <div className="flex items-start gap-4 mb-6">
                  <div className="bg-amber-100 p-3 rounded-full">
                    <BookOpen className="h-8 w-8 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-gray-800 mb-3">
                      Where Generosity Meets Gratitude
                    </h3>
                    <p className="text-lg font-semibold text-gray-600 leading-relaxed mb-6">
                      Behind every donation is a donor's heart. Behind every pilgrimage is a seeker's prayer. Together, they create stories that inspire the world.
                    </p>
                  </div>
                </div>
                <p className="text-gray-600 font-semibold mb-8 leading-relaxed">
                  Your contribution doesn't just fund a journey — it transforms lives, strengthens faith, and creates bonds of brotherhood that transcend borders. These authentic testimonials showcase the profound impact of giving, proving that when we lift others up, we all rise together in the spirit of compassion and unity.
                </p>
                <button
                  onClick={() => setShowForm(true)}
                  className="bg-yellow-500 hover:bg-yellow-600 cursor-pointer text-white px-8 py-3 rounded-lg font-semibold text-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2"
                >
                  <Plus className="h-5 w-5" />
                  Share Your Sacred Story
                </button>
              </div>
              
              {/* Right side - Testimonial Cards */}
              <div className="lg:w-1/3">
                <div className="space-y-6">
                  {/* Sample testimonial cards */}
                  <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-[#C8A44D] rounded-full flex items-center justify-center">
                        <span className="text-white font-semibold">IH</span>
                      </div>
                      <div className="ml-3">
                        <h4 className="font-semibold text-gray-800">Imran Hamza</h4>
                        <p className="text-sm text-gray-600">Pakistan - Hajj</p>
                      </div>
                    </div>
                    <p className="text-gray-700 text-sm italic mb-3">
                      "Through your kindness, my mother and I walked in the footsteps of the Prophet (PBUH). Your generosity turned our impossible dream into the most sacred reality. JazakAllah Khair for making us whole."
                    </p>
                   <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-[#C8A44D] rounded-full flex items-center justify-center">
                        <span className="text-white font-semibold">AA</span>
                      </div>
                      <div className="ml-3">
                        <h4 className="font-semibold text-gray-800">Ahmad Ali</h4>
                        <p className="text-sm text-gray-600">UAE - Umrah</p>
                      </div>
                    </div>
                    <p className="text-gray-700 text-sm italic mb-3">
                      "Standing before the Kaaba, I prayed for every generous soul who made this moment possible. Your donation became my spiritual rebirth. May Allah multiply your rewards infinitely."
                    </p>
                   <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                  
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Notifications */}
          {successMessage && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800">
              <div className="flex items-center space-x-2">
                <span className="font-medium">{successMessage}</span>
              </div>
            </div>
          )}
          {errorMessage && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800">
              <div className="flex items-center space-x-2">
                <XCircle className="h-5 w-5" />
                <span className="font-medium">{errorMessage}</span>
              </div>
            </div>
          )}

          {/* Community Stories Header */}
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Community Testimonials
            </h3>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Real pilgrims sharing authentic experiences of how your donations transformed their spiritual journey and touched their hearts forever. Each story is a testament to the power of collective compassion.
            </p>
          </div>

          {/* Stories Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.isArray(stories) && stories.length > 0 ? (
              stories.map((story, index) => (
                <div
                  key={story._id || index}
                  className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-200"
                >
                  {/* File preview */}
                  <div className="h-48 overflow-hidden bg-gray-100">
                    {story.fileType?.startsWith("video/") ? (
                      <video controls className="w-full h-full object-cover">
                        <source
                          src={`${backendUrl}/stories/file/${story._id}`}
                          type={story.fileType}
                        />
                        Your browser does not support the video tag.
                      </video>
                    ) : story.fileType?.startsWith("image/") ? (
                      <img
                        src={`${backendUrl}/stories/file/${story._id}`}
                        alt={story.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300 cursor-pointer"
                        onClick={() =>
                          setPreviewImage(
                            `${backendUrl}/stories/file/${story._id}`
                          )
                        }
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <a
                          href={`${backendUrl}/stories/file/${story._id}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-[#C8A44D] text-white px-6 py-3 rounded-lg font-semibold hover:bg-amber-700 transition"
                        >
                          View File
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-start mb-4">
                      <Quote className="h-5 w-5 text-amber-600 mr-3 mt-1 flex-shrink-0" />
                      <h3 className="font-bold text-xl text-gray-800 leading-tight">
                        {story.title}
                      </h3>
                    </div>

                    <div className="flex items-center text-sm text-gray-500 mb-4 space-x-4">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {story.location || "Global Community"}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {new Date(story.createdAt).toLocaleDateString()}
                      </div>
                    </div>

                    <p className="text-gray-700 leading-relaxed italic">
                      "{story.description}"
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-20">
                <div className="bg-white rounded-xl shadow-md p-12 border border-gray-200">
                  <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-700 mb-2">
                    Your Story Awaits
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Be the first to inspire our global community by sharing how compassion changed your life. 
                    Your journey could be the beacon of hope someone else needs to see.
                  </p>
                  <button
                    onClick={() => setShowForm(true)}
                    className="bg-[#C8A44D] text-white px-8 py-4 rounded-lg font-semibold hover:bg-amber-700 transition"
                  >
                    Share Your Transformation
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Impact Statistics */}
        <section className="py-20 bg-white rounded-2xl shadow-lg mb-20">
          <div className="text-center mb-12 px-8">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Miracles Made Possible</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Every number represents a dream fulfilled, a prayer answered, and a life transformed through the collective power of giving. Together, we're building bridges of compassion across the globe.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 px-8">
            <div className="text-center p-6 border-2 border-[#C8A44D] rounded-xl hover:bg-amber-50 transition-colors">
              <div className="text-4xl font-bold text-[#C8A44D] mb-2">120+</div>
              <div className="text-gray-600 font-bold mb-1">Sacred Dreams Fulfilled</div>
              <div className="text-sm font-medium text-gray-500">Pilgrims from Pakistan, Indonesia, Nigeria, UAE, and 14 other nations have walked the sacred paths</div>
            </div>
            <div className="text-center p-6 border-2 border-[#C8A44D] rounded-xl hover:bg-amber-50 transition-colors">
              <div className="text-4xl font-bold text-[#C8A44D] mb-2">$250,000+</div>
              <div className="text-gray-600 font-bold mb-1">Generosity Unleashed</div>
              <div className="text-sm font-medium text-gray-500">Compassionate hearts from 20+ countries proving that kindness knows no boundaries</div>
            </div>
            <div className="text-center p-6 border-2 border-[#C8A44D] rounded-xl hover:bg-amber-50 transition-colors">
              <div className="text-4xl font-bold text-[#C8A44D] mb-2">18</div>
              <div className="text-gray-600 font-bold mb-1">Nations United in Faith</div>
              <div className="text-sm font-medium text-gray-500">A global tapestry of giving where every thread strengthens the fabric of humanity</div>
            </div>
          </div>
        </section>

     {/* Every Journey Inspires */}
        <section className="py-20">
          <div className="max-w-6xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 md:p-12">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-800 mb-6">The Ripple Effect of Compassion</h2>
                <p className="text-lg text-gray-600 leading-relaxed max-w-4xl mx-auto">
                  Every story shared here is more than words on a screen — it's a testament to the transformative power of human kindness. 
                  Behind each testimonial lies a profound truth: when we give to help others reach the sacred, we ourselves are blessed beyond measure. 
                  These voices remind us that charity isn't just about changing someone else's life; it's about discovering the divine within ourselves.
                </p>
              </div>
              
              {/* Features Grid */}
              <div className="grid md:grid-cols-3 gap-8 mb-12">
                <div className="text-center p-6 bg-amber-50 rounded-xl border border-amber-200">
                  <div className="w-16 h-16 bg-[#C8A44D] rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">Hearts Connected</h3>
                  <p className="text-gray-600">
                    Each story weaves together souls across continents, creating an unbreakable bond of faith, hope, and shared humanity that transcends all differences.
                  </p>
                </div>
                
                <div className="text-center p-6 bg-amber-50 rounded-xl border border-amber-200">
                  <div className="w-16 h-16 bg-[#C8A44D] rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">Global Brotherhood</h3>
                  <p className="text-gray-600">
                    Witness how generosity erases borders, uniting strangers in a sacred mission that proves we are one family under the divine canopy of compassion.
                  </p>
                </div>
                
                <div className="text-center p-6 bg-amber-50 rounded-xl border border-amber-200">
                  <div className="w-16 h-16 bg-[#C8A44D] rounded-full flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">Legacy of Light</h3>
                  <p className="text-gray-600">
                    Every shared experience becomes a guiding star for future pilgrims, creating an eternal chain of inspiration that will light paths for generations to come.
                  </p>
                </div>
              </div>
              
              {/* Quote Section */}
              <div className="bg-gray-50 rounded-xl p-8 border-l-4 border-amber-600">
                <div className="flex items-start">
                  <Quote className="h-8 w-8 text-amber-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-xl text-gray-700 italic leading-relaxed mb-4">
                      "In every story we share, we plant seeds of hope in hearts we may never meet. When a seeker tells their tale of transformation, 
                      they don't just honor their benefactors — they kindle the flame of giving in future donors. This is how compassion multiplies: 
                      one story at a time, one heart at a time, one sacred journey at a time."
                    </p>
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-[#C8A44D] rounded-full flex items-center justify-center mr-3">
                        <span className="text-white font-bold">GH</span>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800">Give With Hajj Foundation</p>
                        <p className="text-sm text-gray-600">Bridging Hearts, Building Dreams</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>


      {/* Story Submission Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-800">
                  Share Your Sacred Journey
                </h3>
                <button
                  onClick={() => setShowForm(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition"
                >
                  <X className="h-6 w-6 text-gray-600" />
                </button>
              </div>

              <div className="mb-6 p-4 bg-amber-50 rounded-lg border border-amber-200">
                <p className="text-amber-800 text-sm leading-relaxed">
                  <strong>Your voice matters.</strong> By sharing your story, you inspire others and show the world the beautiful impact of generosity. 
                  Help us build a community where every act of kindness creates ripples of hope across the globe.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Story Title
                  </label>
                  <input
                    type="text"
                    name="title"
                    placeholder="e.g., 'How Your Generosity Changed My Life Forever' or 'My First Steps in Makkah'"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Your Story of Transformation
                  </label>
                  <textarea
                    name="description"
                    placeholder="Share your heartfelt journey... How did the pilgrimage change you? What moments will you never forget? How did it feel to know strangers cared enough to make your dream possible? Your authentic experience will touch hearts and inspire others to give."
                    value={formData.description}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none transition resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Add Photo or Video (Optional)
                  </label>
                  <input
                    type="file"
                    name="file"
                    accept="image/*,video/*"
                    onChange={handleChange}
                    className="w-full p-4 border-2 border-dashed border-gray-300 rounded-xl hover:border-amber-400 transition cursor-pointer"
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    Share a meaningful moment from your journey to help others connect with your experience.
                  </p>
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 bg-yellow-500  text-white px-6 py-3 rounded-xl font-semibold hover:bg-yellow-600 disabled:opacity-50 disabled:cursor-not-allowed transition"
                  >
                    {loading ? "Submitting..." : "Inspire Others"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Image Preview Modal */}
      {previewImage && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="relative max-w-6xl max-h-[95vh]">
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute -top-12 right-0 bg-white text-gray-800 rounded-full p-3 shadow-lg hover:bg-gray-100 transition z-10"
            >
              <X className="h-6 w-6" />
            </button>
            <img
              src={previewImage}
              alt="Preview"
              className="rounded-2xl max-h-[95vh] object-contain shadow-2xl"
            />
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default CommunityPage;
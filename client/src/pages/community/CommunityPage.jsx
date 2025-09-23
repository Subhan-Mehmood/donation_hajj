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
  ArrowLeft,
  BookOpen,
  Camera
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
        setTimeout(() => {
          navigate('/seeker/login')
        }, 5000);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <Header/>
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-indigo-700 py-20">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center mx-auto mb-8">
            <BookOpen className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-5xl font-bold text-white mb-6">
            Stories of Faith & Hope
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Every journey is sacred. Every voice matters. Discover how compassion 
            and faith have transformed lives and created meaningful change in our community.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* About Community */}
        <div className="bg-white rounded-3xl shadow-lg border p-10 mb-16">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Heart className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Share Your Story?
            </h2>
          </div>
          <p className="text-lg text-gray-700 leading-relaxed max-w-4xl mx-auto text-center">
            Stories are more than words — they are reflections of hope, faith, and transformation.  
            By sharing your journey, you inspire others to give, to dream, and to keep striving toward their own sacred paths.  
            Together, we're not just funding pilgrimages, we're building a community rooted in compassion and faith.
          </p>
        </div>

        {/* How It Works */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 text-center border">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Quote className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-blue-700 mb-4">1. Share</h3>
            <p className="text-gray-600 leading-relaxed">Tell us your journey — your challenges, your dreams, and how this path has shaped your faith.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 text-center border">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Users className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-green-700 mb-4">2. Inspire</h3>
            <p className="text-gray-600 leading-relaxed">Your story becomes a light for others, encouraging them to support and uplift seekers of the sacred journey.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 text-center border">
            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Star className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-purple-700 mb-4">3. Transform</h3>
            <p className="text-gray-600 leading-relaxed">Each contribution and shared experience transforms lives — both for givers and receivers.</p>
          </div>
        </div>

        {/* Notifications */}
        {successMessage && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800">
            <div className="flex items-center space-x-2">
              <span className="font-medium">{successMessage}</span>
            </div>
          </div>
        )}
        {errorMessage && (
          <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800">
            <div className="flex items-center space-x-2">
              <XCircle className="h-5 w-5" />
              <span className="font-medium">{errorMessage}</span>
            </div>
          </div>
        )}

        {/* Submit Story Button */}
        <div className="text-center mb-16">
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-10 py-4 rounded-2xl font-semibold hover:from-blue-700 hover:to-indigo-800 transform hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
          >
            <Plus className="h-5 w-5 mr-2" />
            Share Your Story
          </button>
        </div>

        {/* Story Submission Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-8">
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center">
                      <Camera className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      Share Your Journey
                    </h3>
                  </div>
                  <button
                    onClick={() => setShowForm(false)}
                    className="p-2 hover:bg-gray-100 rounded-full transition"
                  >
                    <X className="h-6 w-6 text-gray-600" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Story Title
                    </label>
                    <input
                      type="text"
                      name="title"
                      placeholder="Give your story a meaningful title..."
                      value={formData.title}
                      onChange={handleChange}
                      required
                      className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:border-blue-500 focus:outline-none transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Your Story
                    </label>
                    <textarea
                      name="description"
                      placeholder="Share your journey, experiences, and how it transformed your life..."
                      value={formData.description}
                      onChange={handleChange}
                      required
                      rows="6"
                      className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:border-blue-500 focus:outline-none transition resize-none"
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
                      className="w-full p-4 border-2 border-dashed border-gray-300 rounded-2xl hover:border-blue-400 transition cursor-pointer"
                    />
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-2xl font-semibold hover:bg-gray-50 transition"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-6 py-3 rounded-2xl font-semibold hover:from-blue-700 hover:to-indigo-800 disabled:opacity-50 disabled:cursor-not-allowed transition"
                    >
                      {loading ? "Submitting..." : "Submit Story"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Stories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.isArray(stories) && stories.length > 0 ? (
            stories.map((story, index) => (
              <div
                key={story._id || index}
                className="bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group border"
              >
                {/* File preview */}
                <div className="h-56 overflow-hidden bg-gray-100">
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
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 cursor-pointer"
                      onClick={() =>
                        setPreviewImage(
                          `${backendUrl}/stories/file/${story._id}`
                        )
                      }
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-100">
                      <a
                        href={`${backendUrl}/stories/file/${story._id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-semibold hover:bg-blue-700 transition"
                      >
                        View File
                      </a>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start mb-4">
                    <Quote className="h-6 w-6 text-blue-500 mr-3 mt-1 flex-shrink-0" />
                    <h3 className="font-bold text-xl text-gray-900 leading-tight">
                      {story.title}
                    </h3>
                  </div>

                  <div className="flex items-center text-sm text-gray-500 mb-4 space-x-4">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {story.location || "Community"}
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
              <div className="bg-white rounded-3xl shadow-lg p-12 border">
                <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-700 mb-2">
                  No Stories Yet
                </h3>
                <p className="text-gray-600 mb-6">
                  Be the first to inspire others by sharing your transformative
                  journey with us.
                </p>
                <button
                  onClick={() => setShowForm(true)}
                  className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-8 py-4 rounded-2xl font-semibold hover:from-blue-700 hover:to-indigo-800 transition"
                >
                  Share Your Story
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Call to Action */}
        <div className="mt-24 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl shadow-xl p-12 text-white">
            <div className="max-w-3xl mx-auto">
              <h3 className="text-3xl font-bold mb-4">
                Be Part of Someone's Sacred Journey
              </h3>
              <p className="text-lg text-blue-100 mb-8 leading-relaxed">
                Your compassion can turn prayers into reality. Contribute today
                and join a growing community that believes in{" "}
                <span className="text-yellow-400 font-semibold">
                  kindness, faith, and transformation
                </span>
                .
              </p>
              <Link
                to="/donor/login"
                className="inline-flex items-center bg-yellow-500 text-blue-900 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-yellow-400 transform hover:-translate-y-1 hover:shadow-lg transition"
              >
                <Heart className="h-5 w-5 mr-2" />
                Start Contributing Now
              </Link>
            </div>
          </div>
        </div>
      </div>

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
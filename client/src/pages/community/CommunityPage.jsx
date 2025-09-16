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
  XCircle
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
        setErrorMessage("Authrization Failed Please Login First")
       setTimeout(() => {
         navigate('/seeker/login')
       }, 5000);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="stories" className="bg-gradient-to-br from-slate-50 via-white to-slate-100 min-h-screen">
       <Header/>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">

        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="bg-indigo-100 p-4 rounded-full">
              <Heart className="h-10 w-10 text-indigo-600" />
            </div>
          </div>
          <h1 className="text-5xl font-extrabold text-slate-800 leading-tight mb-4">
            Stories of Transformation
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Every journey is sacred. Every voice matters. Explore how{" "}
            <span className="text-indigo-600 font-semibold">
              compassion and faith
            </span>{" "}
            have empowered lives and created meaningful change.
          </p>
          
        </div>
        {/* About Community */}
<div className="bg-gradient-to-r from-blue-50 via-white to-yellow-50 rounded-3xl shadow-md border p-10 mb-16">
  <h2 className="text-3xl font-extrabold text-indigo-700 mb-4 text-center">
    Why Share Your Story?
  </h2>
  <p className="text-lg text-slate-700 leading-relaxed max-w-4xl mx-auto text-center">
    Stories are more than words — they are reflections of hope, faith, and transformation.  
    By sharing your journey, you inspire others to give, to dream, and to keep striving toward their own sacred paths.  
    Together, we’re not just funding pilgrimages, we’re building a community rooted in compassion and faith.
  </p>
</div>

{/* How It Works */}
<div className="grid md:grid-cols-3 gap-8 mb-16">
  <div className="bg-white p-8 rounded-2xl shadow hover:shadow-lg transition text-center">
    <h3 className="text-xl font-bold text-blue-700 mb-2">1. Share</h3>
    <p className="text-slate-600">Tell us your journey — your challenges, your dreams, and how this path has shaped your faith.</p>
  </div>
  <div className="bg-white p-8 rounded-2xl shadow hover:shadow-lg transition text-center">
    <h3 className="text-xl font-bold text-blue-700 mb-2">2. Inspire</h3>
    <p className="text-slate-600">Your story becomes a light for others, encouraging them to support and uplift seekers of the sacred journey.</p>
  </div>
  <div className="bg-white p-8 rounded-2xl shadow hover:shadow-lg transition text-center">
    <h3 className="text-xl font-bold text-blue-700 mb-2">3. Transform</h3>
    <p className="text-slate-600">Each contribution and shared experience transforms lives — both for givers and receivers.</p>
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



        {/* Submit Story Button */}
        <div className="text-center mb-16">
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-10 py-4 rounded-2xl font-semibold hover:from-indigo-700 hover:to-blue-700 transform hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
          >
            <Plus className="h-5 w-5 mr-2" />
            Share Your Story
          </button>
        </div>

        {/* Story Submission Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-8">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold text-slate-800">
                    Share Your Journey
                  </h3>
                  <button
                    onClick={() => setShowForm(false)}
                    className="p-2 hover:bg-slate-100 rounded-full transition"
                  >
                    <X className="h-6 w-6 text-slate-600" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Story Title
                    </label>
                    <input
                      type="text"
                      name="title"
                      placeholder="Give your story a meaningful title..."
                      value={formData.title}
                      onChange={handleChange}
                      required
                      className="w-full p-4 border-2 border-slate-200 rounded-xl focus:border-indigo-500 focus:outline-none transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Your Story
                    </label>
                    <textarea
                      name="description"
                      placeholder="Share your journey, experiences, and how it transformed your life..."
                      value={formData.description}
                      onChange={handleChange}
                      required
                      rows="6"
                      className="w-full p-4 border-2 border-slate-200 rounded-xl focus:border-indigo-500 focus:outline-none transition resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Add Photo or Video (Optional)
                    </label>
                    <input
                      type="file"
                      name="file"
                      accept="image/*,video/*"
                      onChange={handleChange}
                      className="w-full p-4 border-2 border-dashed border-slate-300 rounded-xl hover:border-indigo-400 transition cursor-pointer"
                    />
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="flex-1 px-6 py-3 border-2 border-slate-300 text-slate-700 rounded-xl font-semibold hover:bg-slate-50 transition"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-indigo-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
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
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {Array.isArray(stories) && stories.length > 0 ? (
            stories.map((story, index) => (
              <div
                key={story._id || index}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden group border"
              >
                {/* File preview */}
                <div className="h-56 overflow-hidden bg-slate-100">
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
                    <div className="w-full h-full flex items-center justify-center">
                      <a
                        href={`${backendUrl}/stories/file/${story._id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition"
                      >
                        View File
                      </a>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start mb-4">
                    <Quote className="h-6 w-6 text-indigo-500 mr-3 mt-1" />
                    <h3 className="font-bold text-xl text-slate-800 leading-tight">
                      {story.title}
                    </h3>
                  </div>

                  <div className="flex items-center text-sm text-slate-500 mb-4 space-x-4">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {story.location || "Unknown"}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {new Date(story.createdAt).toLocaleDateString()}
                    </div>
                  </div>

                  <p className="text-slate-700 leading-relaxed italic">
                    "{story.description}"
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-20">
              <div className="bg-white rounded-2xl shadow-md p-12">
                <Heart className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-slate-700 mb-2">
                  No Stories Yet
                </h3>
                <p className="text-slate-600 mb-6">
                  Be the first to inspire others by sharing your transformative
                  journey with us.
                </p>
                <button
                  onClick={() => setShowForm(true)}
                  className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-indigo-700 hover:to-blue-700 transition"
                >
                  Share Your Story
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Call to Action */}
        <div className="mt-24 text-center">
          <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-3xl shadow-xl border p-12">
            <div className="max-w-3xl mx-auto">
              <h3 className="text-3xl font-bold text-slate-800 mb-4">
                Be Part of Someone's Sacred Journey
              </h3>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Your compassion can turn prayers into reality. Contribute today
                and join a growing community that believes in{" "}
                <span className="text-indigo-600 font-semibold">
                  kindness, faith, and transformation
                </span>
                .
              </p>
              <Link
                to="/donor/login"
                className="inline-flex items-center bg-yellow-500 text-slate-900 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-yellow-400 transform hover:-translate-y-1 hover:shadow-lg transition"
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
              className="absolute -top-12 right-0 bg-white text-slate-800 rounded-full p-3 shadow-lg hover:bg-slate-100 transition z-10"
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
    </section>
  );
};

export default CommunityPage;

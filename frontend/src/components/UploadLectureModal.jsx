import { useState } from "react";
import { X, Upload } from "lucide-react";
import api from "../axios";

function UploadLectureModal({ isOpen, onClose, courseId, onUploadSuccess }) {

    const [title, setTitle] = useState("");
    const [videoFile, setVideoFile] = useState(null);
    const [loading, setLoading] = useState(false);

    if (!isOpen) return null;

    const handleUpload = async () => {

        if (!title || !videoFile) {
            alert("Please enter title and choose a video.");
            return;
        }

        try {

            setLoading(true);

            const formData = new FormData();

            formData.append("title", title);
            formData.append("course_id", courseId);
            formData.append("video", videoFile);

            await api.post("/lectures/upload", formData);

            alert("Lecture uploaded successfully.");

            onUploadSuccess();

            onClose();

        } catch (err) {

            console.log(err);
            alert("Upload failed.");

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

            <div className="bg-white rounded-2xl shadow-2xl w-[500px] p-8 animate-in fade-in zoom-in">

                <div className="flex justify-between items-center mb-6">

                    <h2 className="text-2xl font-bold">
                        Upload Lecture
                    </h2>

                    <button onClick={onClose}>
                        <X />
                    </button>

                </div>

                <div className="space-y-5">

                    <div>

                        <label className="block mb-2 font-semibold">
                            Lecture Title
                        </label>

                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full border rounded-xl p-3"
                            placeholder="Enter lecture title"
                        />

                    </div>

                    <div>

                        <label className="block mb-2 font-semibold">
                            Upload Video
                        </label>

                        <input
                            type="file"
                            accept="video/*"
                            onChange={(e) => setVideoFile(e.target.files[0])}
                        />

                    </div>

                    <button
                        disabled={loading}
                        onClick={handleUpload}
                        className="w-full bg-violet-600 hover:bg-violet-700 text-white rounded-xl py-3 flex justify-center gap-2"
                    >

                        <Upload />

                        {loading ? "Uploading..." : "Upload Lecture"}

                    </button>

                </div>

            </div>

        </div>

    );

}

export default UploadLectureModal;
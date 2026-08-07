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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="w-[500px] rounded-[28px] border border-[#B0EDF9]/80 bg-white p-8 shadow-[0_24px_60px_-24px_rgba(4,52,76,0.4)]">
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-[#04344C]">
                        Upload Lecture
                    </h2>

                    <button onClick={onClose} className="rounded-full bg-[#eafcff] p-2 text-[#04344C]">
                        <X />
                    </button>
                </div>

                <div className="space-y-5">
                    <div>
                        <label className="mb-2 block font-semibold text-[#04344C]">
                            Lecture Title
                        </label>

                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full rounded-xl border border-[#B0EDF9] bg-[#f7fcfe] p-3 text-[#04344C] outline-none ring-0"
                            placeholder="Enter lecture title"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block font-semibold text-[#04344C]">
                            Upload Video
                        </label>

                        <input
                            type="file"
                            accept="video/*"
                            onChange={(e) => setVideoFile(e.target.files[0])}
                            className="block w-full rounded-xl border border-dashed border-[#B0EDF9] bg-[#f7fcfe] p-3 text-sm text-[#5b8092]"
                        />
                    </div>

                    <button
                        disabled={loading}
                        onClick={handleUpload}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#04344C] py-3 font-semibold text-white transition hover:bg-[#0a5876]"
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
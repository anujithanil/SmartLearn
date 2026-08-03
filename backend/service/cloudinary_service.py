import cloudinary.uploader

class CloudinaryService:

    @staticmethod
    def upload_video(filepath):

        result = cloudinary.uploader.upload_large(
            filepath,
            resource_type="video",
            folder="smartlearn"
        )

        return {
            "url": result["secure_url"],
            "duration": result["duration"],
            "public_id": result["public_id"]
        }
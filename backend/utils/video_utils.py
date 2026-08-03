import os
import subprocess


class VideoUtils:

    @staticmethod
    def extract_audio(video_path):

        base_name = os.path.splitext(video_path)[0]
        audio_path = base_name + ".wav"

        command = [
            "ffmpeg",
            "-y",                 # overwrite if file exists
            "-i", video_path,
            "-vn",                # no video
            "-ac", "1",           # mono
            "-ar", "16000",       # 16kHz
            "-acodec", "pcm_s16le",
            audio_path
        ]

        subprocess.run(
            command,
            check=True,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE
        )

        return audio_path
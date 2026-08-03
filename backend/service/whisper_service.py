import whisper


class WhisperService:

    model = whisper.load_model("base")

    @staticmethod
    def transcribe(audio_path):

        result = WhisperService.model.transcribe(audio_path)

        return result["text"]
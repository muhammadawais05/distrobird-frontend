import { doNothing, normalizeData } from "./../object";

export const normalizePersonPayload = (payload) => {
  const data = normalizeData({ data: payload.person });
  payload.person = Object.values(data.person)[0];
  payload.channel = Object.values(data.channel || {})[0];
  payload.clearbit_data = Object.values(data.clearbit_data || {})[0];
  return payload;
};

export const testMicrophone = (audio, values, mediaRecorder, cleanUp = doNothing) => {
  audio.current.pause();
  navigator.mediaDevices
    .getUserMedia({
      audio: values.microphone ? { deviceId: values.microphone.value } : true
    })
    .then((stream) => {
      mediaRecorder.current = new MediaRecorder(stream);
      mediaRecorder.current.start();
      const audioChunks = [];

      mediaRecorder.current.addEventListener("dataavailable", (event) => {
        audioChunks.push(event.data);
      });

      setTimeout(() => {
        if (mediaRecorder.current?.state === "recording") {
          mediaRecorder.current.addEventListener("stop", () => {
            cleanUp();
            const audioBlob = new Blob(audioChunks);
            audio.current.src = URL.createObjectURL(audioBlob);
            audio.current.play();
          });
          mediaRecorder.current.stop();
        }
      }, 4000);
    })
    .catch(cleanUp);
};

export const connectionStatus = (conference) => {
  if (conference.attributes.route_mode === "to_app") {
    if (conference.attributes.transferred) return <span className="tag-status tag-status-answered">Transferred</span>;
    if (conference.attributes.answered) return <span className="tag-status tag-status-answered">Answered</span>;
    if (conference.attributes.declined) return <span className="tag-status tag-status-declined">Declined</span>;
    if (conference.attributes.callback_at) return <span className="tag-status tag-status-snoozed">Snoozed</span>;
    if (conference.attributes.missed) return <span className="tag-status tag-status-missed">Missed</span>;
    if (conference.attributes.status === "is_completed")
      return <span className="tag-status tag-status-declined">Dropped off</span>;
    return <span className="tag-status tag-status-routed">Waiting in queue</span>;
  }
  if (conference.attributes.route_mode === "to_voicemail")
    return <span className="tag-status tag-status-routed">Voicemail</span>;
  if (conference.attributes.route_mode === "textback")
    return <span className="tag-status tag-status-routed">Textback</span>;
  if (conference.attributes.route_mode === "to_saved_message")
    return <span className="tag-status tag-status-routed">Recorded message</span>;
  if (conference.attributes.status === "is_completed")
    return <span className="tag-status tag-status-declined">Dropped off</span>;
  return <span className="tag-status tag-status-routed">Routing</span>;
};

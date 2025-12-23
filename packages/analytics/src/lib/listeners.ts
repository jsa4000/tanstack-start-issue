import { sendEvent } from "./analytics";

function trackLinkClick(element: HTMLAnchorElement) {
  sendEvent("engagement", "link_click", element.innerText, {
    link_text: element.innerText,
    link_url: element.href,
    link_id: element.id,
    link_classes: element.className,
  });
}

function trackButtonClick(element: HTMLButtonElement) {
  sendEvent("engagement", "link_click", element.innerText, {
    button_text: element.innerText,
    button_id: element.id,
    button_classes: element.className,
    button_type: element.type,
  });
}

function trackFormSubmit(element: HTMLFormElement) {
  sendEvent("form", "form_submit", element.name, {
    form_id: element.id,
    form_name: element.name,
    form_classes: element.className,
    form_action: element.action,
  });
}

function trackVideoPlay(element: HTMLVideoElement) {
  sendEvent("video", "video_play", element.title, {
    video_title: element.title,
    video_id: element.id,
    video_src: element.currentSrc,
    video_duration: element.duration,
  });
}

function trackVideoPause(element: HTMLVideoElement) {
  sendEvent("video", "video_pause", element.title, {
    video_title: element.title,
    video_id: element.id,
    video_src: element.currentSrc,
    video_current_time: element.currentTime,
  });
}

function handleClickEvent(event: MouseEvent) {
  const target = event.target as HTMLElement;

  if (target.tagName === "A") {
    trackLinkClick(target as HTMLAnchorElement);
  } else if (target.tagName === "BUTTON") {
    trackButtonClick(target as HTMLButtonElement);
  }
}

function handleFormSubmit(event: SubmitEvent) {
  const target = event.target as HTMLFormElement;
  trackFormSubmit(target);
}

function handleVideoPlay(event: Event) {
  const target = event.target as HTMLVideoElement;
  trackVideoPlay(target);
}

function handleVideoPause(event: Event) {
  const target = event.target as HTMLVideoElement;
  trackVideoPause(target);
}

export function initializeEventListeners() {
  if (typeof document === "undefined") return;

  document.addEventListener("click", handleClickEvent);
  document.addEventListener("submit", handleFormSubmit);
  document.addEventListener("play", handleVideoPlay, true);
  document.addEventListener("pause", handleVideoPause, true);
}

export function removeEventListeners() {
  if (typeof document === "undefined") return;

  document.removeEventListener("click", handleClickEvent);
  document.removeEventListener("submit", handleFormSubmit);
  document.removeEventListener("play", handleVideoPlay, true);
  document.removeEventListener("pause", handleVideoPause, true);
}

import { ChaosEffect } from ".";
import { character } from "../lib/character";

let timer: ReturnType<typeof setTimeout> | null = null;

function resetIdleTimer() {
  if (timer) {
    clearTimeout(timer);
  }


  timer = setTimeout(() => {
    character.say("idle");

    timer = setTimeout(() => {
      character.say("idle");
    }, 20000);

  }, 10000);
}

function handleActivity() {
  resetIdleTimer();
}

export const idleWatcher: ChaosEffect = {
  id: "idle-watcher",

  unlockAt: 100,

  onUnlock() {
    window.addEventListener("mousemove", handleActivity);
    window.addEventListener("click", handleActivity);
    window.addEventListener("keydown", handleActivity);

    resetIdleTimer();
  },

  onDisable() {
    window.removeEventListener("mousemove", handleActivity);
    window.removeEventListener("click", handleActivity);
    window.removeEventListener("keydown", handleActivity);

    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  },
};
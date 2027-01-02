let introSeenInSession = false;

export const hasSeenIntroInSpa = (): boolean => introSeenInSession;

export const markIntroSeenInSpa = (): void => {
  introSeenInSession = true;
};

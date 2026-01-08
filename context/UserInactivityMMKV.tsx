import { router } from "expo-router";
import { useEffect, useRef } from "react";
import { AppState, AppStateStatus } from "react-native";
import { MMKV } from "react-native-mmkv";

const storage = new MMKV({
  id: "UserInactivity",
});

const LOCK_TIME = 3000;

export const UserInactivityProviderMMKV = ({
  children,
}: React.PropsWithChildren) => {
  const appState = useRef(AppState.currentState);

  useEffect(() => {
    const subscription = AppState.addEventListener(
      "change",
      handleAppStateChange
    );

    return () => {
      subscription.remove();
    };
  }, []);

  const handleAppStateChange = (nextAppState: AppStateStatus) => {
    console.log("appState--->", appState.current, nextAppState);

    if (nextAppState === "inactive") {
      router.push("/(modal)/overlay");
    } else {
      if (router.canGoBack()) {
        console.log("canGoBack:", appState.current, nextAppState);

        router.back();
      }
    }

    if (nextAppState === "background") {
      recordStartTime();
    } else if (nextAppState === "active" && appState.current === "background") {
      const startTime = storage.getNumber("startTime");
      if (startTime && Date.now() - startTime > LOCK_TIME) {
        router.push("/(modal)/lock");
      }
    }

    appState.current = nextAppState;
  };

  const recordStartTime = () => {
    storage.set("startTime", Date.now());
  };
  return <>{children}</>;
};

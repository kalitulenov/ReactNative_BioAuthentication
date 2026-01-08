import { router } from "expo-router";
import { useEffect, useRef } from "react";
import { AppState, AppStateStatus } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "UserInactivity_startTime";
const LOCK_TIME = 3000;

export const UserInactivityProvider = ({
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

  const handleAppStateChange = async (nextAppState: AppStateStatus) => {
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
      await recordStartTime();
    } else if (appState.current === "background" && nextAppState === "active") {
      const startTime = await getStartTime();
      if (startTime && Date.now() - startTime > LOCK_TIME) {
        router.push("/(modal)/lock");
      }
    }

    appState.current = nextAppState;
  };

  const recordStartTime = async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, Date.now().toString());
    } catch (error) {
      console.error("Error saving start time:", error);
    }
  };

  const getStartTime = async (): Promise<number | null> => {
    try {
      const value = await AsyncStorage.getItem(STORAGE_KEY);
      return value ? parseInt(value, 10) : null;
    } catch (error) {
      console.error("Error reading start time:", error);
      return null;
    }
  };

  return <>{children}</>;
};

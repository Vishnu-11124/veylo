"use client";

import axios from "axios";
import { useEffect } from "react";

const useGetMe = (enabled: boolean) => {
  useEffect(() => {
    if (!enabled) return;
    const getMe = async () => {
      const { data } = await axios.get("/api/user/myself");
      console.log("data:", data);
    };
    getMe();
  }, [enabled]);
};

export default useGetMe;

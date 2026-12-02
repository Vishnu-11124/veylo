"use client";
import React, { useState } from "react";
import { motion } from "motion/react";
import { Lock, Mail, User, X } from "lucide-react";

type authModelPropType = {
  open: Boolean;
  onClose: () => void;
};
type authModelStateType = "signIn" | "signUp" | "otp";

const AuthModel = ({ open, onClose }: authModelPropType) => {
  const [state, setState] = useState<authModelStateType>("signIn");
  return (
    <>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <div>
              <div>
                <X onClick={onClose} />
              </div>
              <div>
                <h1>Veylo</h1>
              </div>

              <form>
                {state !== "signIn" && (
                  <div>
                    <User />
                    <input type="text" />
                  </div>
                )}
                <div>
                  <Mail />
                  <input type="email" />
                </div>
                <div>
                  <Lock />
                  <input type="password" />
                </div>
                <button>{state === "signIn" ? "Sign In" : "Sign Up"}</button>
                <hr />
                <p>
                  {state === "signIn"
                    ? "Don't have an account?"
                    : "Already have an account?"}{" "}
                  <span
                    onClick={() =>
                      setState(state === "signIn" ? "signUp" : "signIn")
                    }
                  >
                    {state === "signIn" ? "Sign Up" : "Sign In"}
                  </span>
                </p>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
};

export default AuthModel;

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  ReactNode,
} from "react";
import { memberAuthApi, setAuthToken } from "../api";

interface Member {
  id: string;
  name: string;
  phone: string;
  trustScore: number;
}

interface MemberAuthContextValue {
  member: Member | null;
  isAuthenticated: boolean;
  loading: boolean;
  requestOtp: (phone: string) => Promise<void>;
  verifyOtp: (phone: string, otp: string) => Promise<void>;
  logout: () => void;
}

const MemberAuthContext = createContext<MemberAuthContextValue | undefined>(
  undefined,
);

export function MemberAuthProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [member, setMember] = useState<Member | null>(() => {
    const saved = localStorage.getItem("member_user");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    setLoading(false);
  }, []);

  const requestOtp = useCallback(async (phone: string) => {
    await memberAuthApi.sendOtp(phone);
  }, []);

  const verifyOtp = useCallback(async (phone: string, otp: string) => {
    const response = await memberAuthApi.verifyOtp(phone, otp);

    const memberData: Member = {
      id: String(response.member_id),
      name: response.name,
      phone: response.phone,
      trustScore: response.trust_score,
    };

    setMember(memberData);
    localStorage.setItem("member_user", JSON.stringify(memberData));
    setAuthToken(response.token);
  }, []);

  const logout = useCallback(() => {
    setMember(null);
    localStorage.removeItem("member_user");
    setAuthToken(null);
  }, []);

  return (
    <MemberAuthContext.Provider
      value={{
        member,
        isAuthenticated: !!member,
        loading,
        requestOtp,
        verifyOtp,
        logout,
      }}
    >
      {children}
    </MemberAuthContext.Provider>
  );
}

export function useMemberAuth() {
  const ctx = useContext(MemberAuthContext);
  if (!ctx) {
    throw new Error("useMemberAuth must be used within MemberAuthProvider");
  }
  return ctx;
}

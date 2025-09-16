import { createContext, useReducer, ReactNode, useContext } from "react";

// 1. State + Action
interface AuthState {
  user: string | null;
  isDarkMode: boolean;
}

type AuthAction =
  | { type: "LOGIN"; payload: string }
  | { type: "LOGOUT" }
  | { type: "TOGGLE_THEME" }
  | { type: "RESET" };

// 2. Estado inicial
const initialState: AuthState = {
  user: null,
  isDarkMode: false,
};

// 3. Reducer
function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "LOGIN":
      return { ...state, user: action.payload };
    case "LOGOUT":
      return { ...state, user: null };
    case "TOGGLE_THEME":
      return { ...state, isDarkMode: !state.isDarkMode };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

// 4. Criar Context
const AuthContext = createContext<{
  state: AuthState;
  dispatch: React.Dispatch<AuthAction>;
}>({
  state: initialState,
  dispatch: () => undefined,
});

// 5. Provider
export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  return (
    <AuthContext.Provider value={{ state, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
}

// 6. Custom Hook (atalho)
export function useAuth() {
  return useContext(AuthContext);
}

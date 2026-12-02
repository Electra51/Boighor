import { PayloadAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit';

interface IUserState {
  user: {
    email: string | null;
  };
  isLoading: boolean;
  isInitializing: boolean;
  isError: boolean;
  error: string | null;
}

interface ICredential {
  email: string;
  password: string;
}

type AuthErrorPayload = string | null;

const initialState: IUserState = {
  user: { email: null },
  isLoading: false,
  isInitializing: true,
  isError: false,
  error: null,
};

const AUTH_ERROR_MESSAGES: Record<string, string> = {
  'auth/email-already-in-use': 'An account with this email already exists.',
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/weak-password': 'Password must be at least 6 characters long.',
  'auth/user-not-found': 'No account was found with this email address.',
  'auth/wrong-password': 'Incorrect email or password.',
  'auth/invalid-credential': 'Incorrect email or password.',
  'auth/invalid-login-credentials': 'Incorrect email or password.',
  'auth/user-disabled': 'This account has been disabled.',
  'auth/too-many-requests': 'Too many attempts. Please try again later.',
  'auth/network-request-failed': 'Network error. Please check your connection.',
  'auth/popup-blocked':
    'The sign-in popup was blocked. Please allow popups and try again.',
  'auth/account-exists-with-different-credential':
    'An account with this email already exists using a different sign-in method.',
  'auth/operation-not-allowed': 'This sign-in method is not enabled.',
};

const getFirebaseErrorCode = (error: unknown): string | null => {
  if (typeof error === 'object' && error !== null && 'code' in error) {
    const code = (error as { code?: unknown }).code;
    return typeof code === 'string' ? code : null;
  }

  return null;
};

const getAuthErrorMessage = (error: unknown): string => {
  const code = getFirebaseErrorCode(error);

  if (code) {
    return (
      AUTH_ERROR_MESSAGES[code] ??
      'Something went wrong. Please try again.'
    );
  }

  return 'Something went wrong. Please try again.';
};

const isPopupCancelledError = (error: unknown): boolean => {
  const code = getFirebaseErrorCode(error);
  return (
    code === 'auth/popup-closed-by-user' ||
    code === 'auth/cancelled-popup-request'
  );
};

const loadAuth = async () => {
  const [authModule, firebaseAuth] = await Promise.all([
    import('../../../lib/firebase'),
    import('firebase/auth'),
  ]);

  return { auth: authModule.auth, ...firebaseAuth };
};

export const createUser = createAsyncThunk<
  string | null,
  ICredential,
  { rejectValue: AuthErrorPayload }
>('user/createUser', async ({ email, password }, { rejectWithValue }) => {
  try {
    const { auth, createUserWithEmailAndPassword } = await loadAuth();
    const data = await createUserWithEmailAndPassword(auth, email, password);

    return data.user.email;
  } catch (error) {
    return rejectWithValue(getAuthErrorMessage(error));
  }
});

export const loginUser = createAsyncThunk<
  string | null,
  ICredential,
  { rejectValue: AuthErrorPayload }
>('user/loginUser', async ({ email, password }, { rejectWithValue }) => {
  try {
    const { auth, signInWithEmailAndPassword } = await loadAuth();
    const data = await signInWithEmailAndPassword(auth, email, password);

    return data.user.email;
  } catch (error) {
    return rejectWithValue(getAuthErrorMessage(error));
  }
});

export const googleLogin = createAsyncThunk<
  string | null,
  void,
  { rejectValue: AuthErrorPayload }
>('user/googleLogin', async (_, { rejectWithValue }) => {
  try {
    const { auth, GoogleAuthProvider, signInWithPopup } = await loadAuth();
    const googleProvider = new GoogleAuthProvider();
    const data = await signInWithPopup(auth, googleProvider);

    return data.user.email;
  } catch (error) {
    if (isPopupCancelledError(error)) {
      return rejectWithValue(null);
    }

    return rejectWithValue(getAuthErrorMessage(error));
  }
});

export const logoutUser = createAsyncThunk<
  null,
  void,
  { rejectValue: AuthErrorPayload }
>('user/logoutUser', async (_, { rejectWithValue }) => {
  try {
    const { auth, signOut } = await loadAuth();
    await signOut(auth);

    return null;
  } catch (error) {
    return rejectWithValue(getAuthErrorMessage(error));
  }
});

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<string | null>) => {
      state.user.email = action.payload;
    },
    setInitializing: (state, action: PayloadAction<boolean>) => {
      state.isInitializing = action.payload;
    },
    clearError: (state) => {
      state.isError = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createUser.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.error = null;
      })
      .addCase(createUser.fulfilled, (state, action) => {
        state.user.email = action.payload;
        state.isLoading = false;
      })
      .addCase(createUser.rejected, (state, action) => {
        state.user.email = null;
        state.isLoading = false;
        state.isError = Boolean(action.payload);
        state.error = action.payload ?? null;
      })
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.user.email = action.payload;
        state.isLoading = false;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.user.email = null;
        state.isLoading = false;
        state.isError = Boolean(action.payload);
        state.error = action.payload ?? null;
      })
      .addCase(googleLogin.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.error = null;
      })
      .addCase(googleLogin.fulfilled, (state, action) => {
        state.user.email = action.payload;
        state.isLoading = false;
      })
      .addCase(googleLogin.rejected, (state, action) => {
        state.user.email = null;
        state.isLoading = false;
        state.isError = Boolean(action.payload);
        state.error = action.payload ?? null;
      })
      .addCase(logoutUser.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.error = null;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user.email = null;
        state.isLoading = false;
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = Boolean(action.payload);
        state.error = action.payload ?? null;
      });
  },
});

export const { setUser, setInitializing, clearError } = userSlice.actions;
export default userSlice.reducer;

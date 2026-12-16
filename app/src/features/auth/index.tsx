import { useState, useSyncExternalStore, type ReactNode } from 'react';
import { View } from 'react-native';
import { isSignedIn, onSessionChange, signIn, signUp } from '@/core/api/session';
import { Button, Screen, Text, TextField } from '@/core/design/components';
import { spacing } from '@/core/design/tokens';

/** Shows the app to signed-in people, and the sign-in form to everyone else. */
export function AuthGate({ children }: { children: ReactNode }) {
  const signedIn = useSyncExternalStore(onSessionChange, isSignedIn, () => false);
  return signedIn ? <>{children}</> : <SignIn />;
}

function SignIn() {
  const [creating, setCreating] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const ready = email.includes('@') && password.length >= 8 && !busy;

  const submit = async () => {
    if (!ready) return;
    setBusy(true);
    setError(null);
    try {
      await (creating ? signUp : signIn)(email.trim(), password);
    } catch (e) {
      setError((e as Error).message);
      setBusy(false);
    }
  };

  return (
    <Screen>
      <View style={{ flex: 1, justifyContent: 'center', gap: spacing[3] }}>
        <Text variant="h1">Cinerie</Text>
        <Text variant="small" tone="textMuted">
          {creating ? 'Create your account.' : 'Sign in to your history.'}
        </Text>
        <TextField accessibilityLabel="Email" placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" autoCorrect={false} autoComplete="email" keyboardType="email-address" />
        <TextField accessibilityLabel="Password" placeholder={creating ? 'Password (8+ characters)' : 'Password'} secureTextEntry value={password} onChangeText={setPassword} onSubmitEditing={submit} autoCapitalize="none" autoComplete={creating ? 'new-password' : 'current-password'} />
        {error && (
          <Text variant="small" tone="danger">
            {error}
          </Text>
        )}
        <Button label={creating ? 'Create account' : 'Sign in'} onPress={submit} disabled={!ready} />
        <Button label={creating ? 'I have an account' : 'Create an account'} variant="ghost" onPress={() => { setCreating(!creating); setError(null); }} />
      </View>
    </Screen>
  );
}

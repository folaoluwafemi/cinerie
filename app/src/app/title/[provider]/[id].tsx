import { useLocalSearchParams } from 'expo-router';
import { TitleScreen } from '@/features/title';

export default function TitleRoute() {
  const { provider, id, kind } = useLocalSearchParams<{ provider: string; id: string; kind?: string }>();
  return <TitleScreen provider={provider} id={id} kind={kind === 'series' ? 'series' : 'movie'} />;
}

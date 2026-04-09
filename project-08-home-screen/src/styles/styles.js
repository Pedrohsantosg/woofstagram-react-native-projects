import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4efe7',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 28,
  },
  hero: {
    marginBottom: 24,
    padding: 18,
    borderRadius: 24,
    backgroundColor: '#1f2937',
  },
  kicker: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    color: '#f59e0b',
  },
  heroTitle: {
    marginTop: 8,
    fontSize: 30,
    fontWeight: '800',
    color: '#fff7ed',
  },
  heroSubtitle: {
    marginTop: 8,
    fontSize: 15,
    lineHeight: 22,
    color: '#d1d5db',
  },
  headingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  headingAccent: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 10,
    backgroundColor: '#ea580c',
  },
  heading: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1f2937',
  },
  title: {
    fontSize: 17,
    fontWeight: '800',
    color: '#1f2937',
    textAlign: 'center',
  },
  trendingList: {
    paddingBottom: 8,
    gap: 14,
  },
  woofCard: {
    width: 116,
    paddingVertical: 16,
    paddingHorizontal: 14,
    borderRadius: 22,
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#fff',
    shadowColor: '#111827',
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3,
  },
  avatarRing: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fde68a',
  },
  avatar: {
    backgroundColor: '#e5e7eb',
  },
  postsList: {
    gap: 16,
  },
  postCard: {
    overflow: 'hidden',
    borderRadius: 24,
    backgroundColor: '#fff',
    shadowColor: '#111827',
    shadowOpacity: 0.08,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 4,
  },
  postImage: {
    width: '100%',
    height: 220,
    backgroundColor: '#e5e7eb',
  },
  postContent: {
    padding: 16,
    gap: 8,
  },
  postDescription: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4b5563',
  },
});
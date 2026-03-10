import { View, Text, Pressable, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { BorrowabilityFactor } from '@/lib/types';

const FACTOR_LABELS: Record<BorrowabilityFactor['name'], string> = {
  durability: 'Durability',
  infrequency: 'Infrequency of Use',
  replacementCost: 'Replacement Cost',
  portability: 'Portability',
};

function getScoreLabel(score: number): string {
  if (score >= 9) return 'Excellent readiness';
  if (score >= 7) return 'Great for lending';
  if (score >= 5) return 'Good for lending';
  if (score >= 4) return 'Fair for lending';
  return 'Limited lending potential';
}

function getRatingColor(rating: BorrowabilityFactor['rating']): string {
  switch (rating) {
    case 'High':
      return '#15803d';
    case 'Medium':
      return '#151515';
    case 'Low':
      return '#b91c1c';
  }
}

export default function BorrowabilityScoreScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    name?: string;
    description?: string;
    category?: string;
    condition?: string;
    borrowabilityScore?: string;
    borrowabilityFactors?: string;
    confidence?: string;
    photoUri?: string;
  }>();

  const score = params.borrowabilityScore
    ? parseInt(params.borrowabilityScore, 10)
    : NaN;
  const scoreAvailable = !isNaN(score) && score >= 1 && score <= 10;

  let factors: BorrowabilityFactor[] = [];
  try {
    factors = params.borrowabilityFactors
      ? JSON.parse(params.borrowabilityFactors)
      : [];
  } catch {
    factors = [];
  }

  const handleContinue = () => {
    router.push({
      pathname: '/list/review-edit',
      params: {
        name: params.name,
        description: params.description,
        category: params.category,
        condition: params.condition,
        borrowabilityScore: params.borrowabilityScore,
        borrowabilityFactors: params.borrowabilityFactors,
        confidence: params.confidence,
        photoUri: params.photoUri,
      },
    });
  };

  const handleImprove = () => {
    router.back();
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-5 pt-5 pb-8 gap-5"
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="gap-2.5">
          <Text
            className="font-sans-bold text-focker-green"
            style={{ fontSize: 11, letterSpacing: 1.2 }}
          >
            LISTING QUALITY
          </Text>

          {scoreAvailable ? (
            <>
              <Text className="font-sans-bold text-dark" style={{ fontSize: 32 }}>
                Borrowability{'\n'}score: {score}
              </Text>
              <Text
                className="font-sans-medium"
                style={{ fontSize: 15, color: '#5f5b55' }}
              >
                A stronger listing gets faster{'\n'}requests and fewer clarifying
                {'\n'}messages.
              </Text>
            </>
          ) : (
            <>
              <Text className="font-sans-bold text-dark" style={{ fontSize: 32 }}>
                Score unavailable
              </Text>
              <Text
                className="font-sans-medium"
                style={{ fontSize: 15, color: '#5f5b55' }}
              >
                We couldn{"'"}t calculate a borrowability score{'\n'}for this item.
                You can still list it.
              </Text>
            </>
          )}
        </View>

        {/* Hero Score */}
        {scoreAvailable && (
          <View
            className="items-center justify-center rounded-[14px]"
            style={{
              backgroundColor: score >= 7 ? '#dcfce7' : '#f9fafb',
              height: 180,
              gap: 10,
            }}
          >
            <Text
              className="font-sans-bold"
              style={{
                fontSize: 56,
                color: score >= 7 ? '#15803d' : '#151515',
              }}
            >
              {score}
            </Text>
            <Text
              className="font-sans-bold"
              style={{
                fontSize: 16,
                color: score >= 7 ? '#15803d' : '#151515',
                textAlign: 'center',
              }}
            >
              {getScoreLabel(score)}
            </Text>
          </View>
        )}

        {/* Low score note */}
        {scoreAvailable && score < 4 && (
          <View
            className="rounded-[14px] px-4 py-3"
            style={{ backgroundColor: '#fef3c7' }}
          >
            <Text
              className="font-sans-medium"
              style={{ fontSize: 14, color: '#92400e' }}
            >
              Fragile or high-wear items are harder to lend
            </Text>
          </View>
        )}

        {/* Factor pills — 2x2 grid */}
        {factors.length > 0 && (
          <View style={{ gap: 10 }}>
            <View className="flex-row" style={{ gap: 10 }}>
              {factors.slice(0, 2).map((factor) => (
                <FactorPill key={factor.name} factor={factor} />
              ))}
            </View>
            <View className="flex-row" style={{ gap: 10 }}>
              {factors.slice(2, 4).map((factor) => (
                <FactorPill key={factor.name} factor={factor} />
              ))}
            </View>
          </View>
        )}
      </ScrollView>

      {/* Bottom CTAs */}
      <View className="px-5 pb-8" style={{ gap: 12 }}>
        <Pressable
          className="h-[52px] rounded-[14px] bg-focker-green items-center justify-center"
          onPress={handleContinue}
          accessibilityRole="button"
          accessibilityLabel="Continue to Publish"
        >
          <Text
            className="font-sans-bold text-white"
            style={{ fontSize: 16, textAlign: 'center' }}
          >
            Continue to Publish
          </Text>
        </Pressable>

        <Pressable
          className="h-[52px] rounded-[14px] items-center justify-center"
          onPress={handleImprove}
          accessibilityRole="button"
          accessibilityLabel="Improve Listing"
        >
          <Text
            className="font-sans-bold"
            style={{ fontSize: 14, color: '#6b7280', textAlign: 'center' }}
          >
            Improve Listing
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

function FactorPill({ factor }: { factor: BorrowabilityFactor }) {
  return (
    <View
      className="flex-1 rounded-[14px] justify-center"
      style={{
        backgroundColor: '#f9fafb',
        height: 64,
        paddingHorizontal: 16,
        paddingVertical: 14,
        gap: 4,
      }}
    >
      <Text
        className="font-sans-medium"
        style={{ fontSize: 12, color: '#5f5b55' }}
        numberOfLines={1}
      >
        {FACTOR_LABELS[factor.name] ?? factor.label}
      </Text>
      <Text
        className="font-sans-bold"
        style={{ fontSize: 18, color: getRatingColor(factor.rating) }}
        numberOfLines={1}
      >
        {factor.explanation}
      </Text>
    </View>
  );
}

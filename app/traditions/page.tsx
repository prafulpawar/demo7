"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { useState } from "react"
import { ChevronDown, Heart } from "lucide-react"

const traditions = [
  {
    id: 1,
    title: "The Three Jewels (Triratna)",
    subtitle: "Right Faith, Right Knowledge, Right Conduct",
    content: `The Three Jewels form the foundation of Jain philosophy. They represent the path to spiritual liberation and enlightenment:

Right Faith (Samyak Darshan) - Belief in the core principles of Jainism and reverence for the Tirthankaras.

Right Knowledge (Samyak Jnana) - Understanding the true nature of the soul, matter, and the universe through spiritual wisdom.

Right Conduct (Samyak Charitra) - Following ethical practices and adhering to the Five Great Vows in daily life.

These three elements work together to guide followers toward Moksha (liberation).`,
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: 2,
    title: "The Five Great Vows (Mahavratas)",
    subtitle: "Ahimsa, Satya, Asteya, Brahmacharya, Aparigraha",
    content: `The Five Great Vows are the cornerstone of ethical living in Jainism:

1. Ahimsa (Non-Violence) - Avoiding harm to all living beings through thought, word, and deed. This extends beyond physical harm to include avoiding violence in speech and intention.

2. Satya (Truthfulness) - Speaking truth while avoiding harmful or misleading words. One must be honest without causing injury.

3. Asteya (Non-Stealing) - Not taking anything that is not freely given. Respecting others' possessions and rights.

4. Brahmacharya (Chastity) - Maintaining purity of body and mind. For monastics, this means celibacy; for lay followers, it means marital fidelity and avoiding lust.

5. Aparigraha (Non-Attachment) - Limiting possessions and attachments to worldly things, fostering detachment and simplicity.

These vows are practiced at different levels by monks/nuns (strict observance) and lay followers (adapted practices).`,
    color: "from-purple-500 to-pink-500",
  },
  {
    id: 3,
    title: "The Twelve Vows of Lay Followers (Anuvratas)",
    subtitle: "Modified vows for householders",
    content: `Lay followers practice modified versions of monastic vows:

Five Lesser Vows (Anuvratas):
- Limited non-violence (avoiding harm where possible)
- Limited truthfulness (avoiding lies in specific situations)
- Limited non-stealing (not taking valuable items)
- Limited chastity (marital fidelity)
- Limited non-attachment (limiting possessions)

Seven Vows of Conduct (Gunvratas & Shilavratas):
- Vow of carefulness in practice
- Vow of self-restraint
- Vow of fasting and austerities
- Vow of solitude and meditation
- Vow of self-discipline
- Vow to follow spiritual practices
- Vow to maintain monastic ideals

These vows allow householders to practice Jain principles while maintaining family and professional responsibilities.`,
    color: "from-green-500 to-emerald-500",
  },
  {
    id: 4,
    title: "Paryushan - The Festival of Forgiveness",
    subtitle: "Sacred days of spiritual renewal",
    content: `Paryushan Parva is the most important festival in Jainism, typically observed in August-September over 8 days:

Spiritual Significance:
- Days of deep introspection and soul-searching
- Intensive fasting, meditation, and prayer
- Reading of sacred texts and listening to spiritual discourses
- Strengthening of faith and spiritual commitment

Key Practices:
- Partial or complete fasting
- Increased prayers and mantras
- Confession and repentance (Pratikraman)
- Study of Jain scriptures
- Reduced social activities and entertainment

Samvatsari - Day of Forgiveness:
The final day of Paryushan, when followers ask forgiveness for past misdeeds and grant forgiveness to others, renewing relationships and community bonds.

This festival symbolizes the journey toward spiritual purification and progress on the path to liberation.`,
    color: "from-yellow-500 to-orange-500",
  },
  {
    id: 5,
    title: "Diwali - The Festival of Lights",
    subtitle: "Celebrating Lord Mahavira's Nirvana",
    content: `Diwali (Deepavali) holds special significance in Jainism:

The Eternal Flame:
Diwali commemorates the day when Lord Mahavira, the 24th Tirthankara, attained Moksha (liberation) and transcended the cycle of birth and death. This moment of ultimate spiritual achievement is celebrated with lights symbolizing the triumph of knowledge over ignorance.

Celebrations Include:
- Lighting of lamps and candles in temples and homes
- Fireworks and decorations
- Family gatherings and festive meals
- Exchanging sweets and gifts
- Ritual worship and prayers
- Forgiveness and reconciliation

Jain New Year:
The day after Diwali marks the beginning of the Jain New Year (Bestu Varsh), symbolizing new beginnings and spiritual renewal.

Spiritual Message:
The lights of Diwali represent the inner light of the soul, the knowledge that leads to liberation, and the victory of righteousness over evil.`,
    color: "from-red-500 to-rose-500",
  },
  {
    id: 6,
    title: "Mahavir Jayanti - Birth of the 24th Tirthankara",
    subtitle: "Celebrating spiritual enlightenment",
    content: `Mahavir Jayanti celebrates the birth of Lord Mahavira, the 24th Tirthankara, typically observed in March or April:

Who Was Mahavira?
Born as Prince Vardhamana, Lord Mahavira renounced worldly life at age 30 to pursue spiritual truth. After 12 years of intense meditation and ascetic practice, he attained Kevaljnan (omniscience) and became the founder of modern Jainism.

Observances:
- Ritual processions and parades (Rath Yatra)
- Elaborate ceremonies in temples
- Reading of his life story and teachings
- Charitable activities and donations
- Vegetarian feasts and community meals
- Sermons on non-violence and spiritual discipline

His Teachings:
Lord Mahavira's philosophy emphasizes:
- Absolute non-violence (Ahimsa)
- Spiritual equality for all beings regardless of caste or gender
- The path to liberation through self-discipline
- The interconnectedness of all living things

Legacy:
His teachings continue to inspire millions of followers worldwide to live with compassion, integrity, and spiritual purpose.`,
    color: "from-indigo-500 to-blue-500",
  },
  {
    id: 7,
    title: "The 24 Tirthankaras - Spiritual Masters",
    subtitle: "Path-finders to liberation",
    content: `Tirthankaras are enlightened souls who have attained Kevaljnan (omniscience) and shown the path to spiritual liberation:

What Does Tirthankara Mean?
"Tirthankara" means "ford-maker" or "bridge-builder" - those who have crossed the ocean of Samsara (cycle of birth and death) and show others the way to liberation.

The 24 Tirthankaras of This Era:
1. Rishabhanatha (Adinatha) - The first Tirthankara
2. Ajitanatha
3. Sambhavanatha
... [continuing through]
24. Mahavira - The most recent

Key Characteristics:
- Each Tirthankara is a perfect embodiment of the Jain ideal
- They possess infinite knowledge, infinite perception, infinite power, and infinite bliss
- They teach the path to liberation through their example
- Each is born into a royal family, renounces worldly life, and achieves Kevaljnan
- They establish the Jain Sangha (community)

Their Teachings:
All Tirthankaras teach the same eternal truths:
- Non-violence (Ahimsa)
- Non-attachment (Aparigraha)
- Self-discipline and asceticism
- Meditation and spiritual practice

Reverence and Worship:
Followers revere Tirthankaras through:
- Daily prayers and mantras
- Temple worship and rituals
- Meditation on their life stories
- Emulation of their virtues
- Fasting on their birth and attainment days`,
    color: "from-violet-500 to-purple-500",
  },
  {
    id: 8,
    title: "Vegetarianism in Jainism",
    subtitle: "Living the principles of Ahimsa",
    content: `Vegetarianism is not merely a dietary choice in Jainism but a fundamental ethical practice:

The Principle of Ahimsa:
Jainism teaches the most strict interpretation of non-violence. Since all living beings possess souls capable of experiencing suffering, harming them through violence is spiritually damaging.

Why Vegetarianism?
- Animals have souls and experience pain
- Eating meat involves the killing of animals
- The practice of vegetarianism minimizes harm to living beings
- Many plant-based foods can sustain human life

Additional Dietary Practices:
- Many Jains avoid root vegetables (onions, garlic, potatoes, carrots) as they harm many microorganisms when uprooted
- Fruits are preferred as they can be harvested without killing the plant
- Devout followers practice fasting on specific days
- Consumption of food is done with gratitude and awareness

Spiritual Benefits:
- Reduces karmic accumulation
- Promotes spiritual purity
- Strengthens compassion and empathy
- Supports physical health and well-being
- Aligns with universal ethical principles

Community Practice:
Vegetarianism is central to Jain community life, influencing:
- Food served at festivals and gatherings
- Restaurant choices when dining together
- Children's education about ethical eating
- Environmental sustainability advocacy`,
    color: "from-teal-500 to-green-500",
  },
]

export default function TraditionsPage() {
  const [expandedId, setExpandedId] = useState(1)
  const [favorites, setFavorites] = useState<number[]>([])

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]))
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Header */}
      <section className="py-12 bg-gradient-to-b from-primary/10 to-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-3">
            Jain Traditions & Philosophy
          </h1>
          <p className="text-lg text-muted-foreground">
            Exploring the spiritual wisdom and sacred practices of Jainism
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {traditions.map((tradition) => (
              <div
                key={tradition.id}
                className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all"
              >
                {/* Header */}
                <button
                  onClick={() => setExpandedId(expandedId === tradition.id ? null : tradition.id)}
                  className={`w-full p-6 flex items-center justify-between bg-gradient-to-r ${tradition.color} bg-opacity-10 hover:bg-opacity-20 transition-all`}
                >
                  <div className="text-left flex-1">
                    <h3 className="text-xl font-serif font-bold text-foreground mb-1">{tradition.title}</h3>
                    <p className="text-sm text-muted-foreground">{tradition.subtitle}</p>
                  </div>
                  <div className="flex items-center gap-3 ml-4">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleFavorite(tradition.id)
                      }}
                      className="p-2 hover:bg-background rounded-lg transition-colors"
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          favorites.includes(tradition.id) ? "fill-red-500 text-red-500" : "text-muted-foreground"
                        }`}
                      />
                    </button>
                    <ChevronDown
                      className={`w-5 h-5 text-foreground transition-transform ${
                        expandedId === tradition.id ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </button>

                {/* Content */}
                {expandedId === tradition.id && (
                  <div className="p-6 border-t border-border">
                    <div className="prose prose-sm max-w-none dark:prose-invert">
                      {tradition.content.split("\n\n").map((paragraph, idx) => (
                        <p key={idx} className="text-muted-foreground mb-4 leading-relaxed whitespace-pre-line">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Quick Reference */}
          <div className="mt-12 p-8 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg border border-border">
            <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Quick Reference</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-foreground mb-3">Key Principles</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Ahimsa (Non-Violence)</li>
                  <li>Satya (Truthfulness)</li>
                  <li>Asteya (Non-Stealing)</li>
                  <li>Brahmacharya (Chastity)</li>
                  <li>Aparigraha (Non-Attachment)</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-3">Major Festivals</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Paryushan Parva (Aug-Sep)</li>
                  <li>Mahavir Jayanti (Mar-Apr)</li>
                  <li>Diwali/Deepavali (Oct-Nov)</li>
                  <li>Kartik Purnima (Oct-Nov)</li>
                  <li>Makar Sankranti (January)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

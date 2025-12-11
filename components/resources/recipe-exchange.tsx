import { ChefHat, Download } from "lucide-react"

const recipes = [
  {
    title: "Khichdi (Comfort Rice & Lentil Dish)",
    category: "Main Course",
    servings: "4 people",
    prepTime: "30 mins",
    description: "Creamy, nourishing comfort food - root-vegetable free",
    ingredients: ["Basmati rice", "Yellow moong dal", "Turmeric", "Salt", "Ghee", "Water"],
  },
  {
    title: "Khandvi (Gram Flour Rolls)",
    category: "Appetizer",
    servings: "6 people",
    prepTime: "20 mins",
    description: "Traditional Gujarati snack - safe for Jain diet",
    ingredients: ["Gram flour", "Yogurt", "Turmeric", "Chili powder", "Mustard seeds", "Oil"],
  },
  {
    title: "Farali Upma (Millet & Vegetable Porridge)",
    category: "Breakfast",
    servings: "2 people",
    prepTime: "15 mins",
    description: "Fasting-friendly superfood breakfast",
    ingredients: ["Millet", "Bottle gourd", "Peanuts", "Turmeric", "Salt", "Oil"],
  },
  {
    title: "Mango Lassi (Yogurt Drink)",
    category: "Beverage",
    servings: "4 people",
    prepTime: "10 mins",
    description: "Refreshing summer drink - completely Jain-compliant",
    ingredients: ["Yogurt", "Mango", "Honey", "Cardamom", "Milk", "Ice"],
  },
]

export default function RecipeExchange() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-2 flex items-center gap-3">
          <ChefHat size={28} />
          Root-Vegetable Free Recipe Exchange
        </h2>
        <p className="text-muted-foreground mb-8">
          Delicious Jain recipes using Canadian-available ingredients - share your family favorites!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {recipes.map((recipe, idx) => (
            <div
              key={idx}
              className="bg-background rounded-lg border border-border p-6 hover:shadow-md transition-shadow"
            >
              <span className="text-xs font-semibold bg-primary/10 text-primary px-2 py-1 rounded-full mb-3 inline-block">
                {recipe.category}
              </span>
              <h3 className="font-semibold text-foreground mb-2">{recipe.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{recipe.description}</p>

              <div className="space-y-2 mb-4 text-xs text-muted-foreground">
                <p>Servings: {recipe.servings}</p>
                <p>Prep Time: {recipe.prepTime}</p>
              </div>

              <button className="w-full flex items-center justify-center gap-2 py-2 text-primary font-medium text-sm hover:bg-primary/10 rounded-lg transition-colors">
                <Download size={16} />
                Download Recipe
              </button>
            </div>
          ))}
        </div>

        <div className="bg-background rounded-lg border border-border p-8">
          <h3 className="text-xl font-semibold text-foreground mb-4">Share Your Recipe</h3>
          <p className="text-muted-foreground mb-6">
            Have a family Jain recipe? Share it with our community and help others maintain their dietary values!
          </p>
          <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
            Submit Your Recipe
          </button>
        </div>
      </div>
    </section>
  )
}

import step1Image from "@/assets/finance-step-1.png";
import step2Image from "@/assets/finance-step-2.png";
import step3Image from "@/assets/finance-step-3.png";
import step4Image from "@/assets/finance-step-4.png";

const steps = [
  {
    number: 1,
    title: "Check Your Credit",
    description:
      "Review your credit score and history to understand your financing options and potential interest rates.",
    image: "/financeImgs/viewing-car.jpg",
  },
  {
    number: 2,
    title: "Browse Our Inventory",
    description:
      "Explore our extensive selection of quality vehicles and find the perfect match for your needs and budget.",
    image: "/financeImgs/filling-contract.jpg",
  },
  {
    number: 3,
    title: "Get Pre-Approved",
    description:
      "Submit your application and get pre-approved for financing. Our team will work to secure the best rates for you.",
    image: "/financeImgs/shaking-hands.jpg",
  },
  {
    number: 4,
    title: "Drive Home Happy",
    description:
      "Complete the paperwork, finalize your financing, and drive away in your dream car today!",
    image: "/financeImgs/happy-couple-enjoying-drive-new-car.jpg",
  },
];

const HowToFinance = () => {
  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4 text-foreground">
          How to <span className="text-accent">Finance</span> Your Car
        </h2>
        <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
          Follow these simple steps to get behind the wheel of your dream
          vehicle
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="bg-card rounded-lg p-6 hover-lift"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary-foreground">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mt-2">
                  {step.title}
                </h3>
              </div>
              <p className="text-muted-foreground mb-6">{step.description}</p>
              <div className="flex justify-center">
                <img
                  src={step.image}
                  alt={step.title}
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowToFinance;

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function FitnessWebsite() {
  const whatsappLink = "https://wa.me/254785327839";

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* HERO */}
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold">Body Reform Wellness</h1>
        <p className="text-gray-600 mt-3 max-w-xl mx-auto">
          Transform Your Body, Build Discipline, and Stay Consistent — With Expert Online Coaching
        </p>
        <a href={whatsappLink} target="_blank">
          <Button className="mt-6 px-6 py-3 text-lg">Start Now on WhatsApp</Button>
        </a>
      </header>

      {/* PROGRAMS */}
      <section className="grid md:grid-cols-3 gap-6 mb-12">
        {[
          { name: "Starter Plan", desc: "Basic workout program", price: "Ksh 2,000" },
          { name: "Pro Plan", desc: "Workout + Nutrition Guide", price: "Ksh 5,000" },
          { name: "Elite Coaching", desc: "1-on-1 Coaching + Weekly Check-ins", price: "Ksh 10,000" },
        ].map((plan, i) => (
          <Card key={i} className="rounded-2xl shadow-lg">
            <CardContent className="p-5 text-center">
              <h2 className="text-xl font-semibold mb-2">{plan.name}</h2>
              <p>{plan.desc}</p>
              <p className="font-bold mt-3">{plan.price}</p>
              <a href={whatsappLink} target="_blank">
                <Button className="mt-4 w-full">Join Now</Button>
              </a>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* TESTIMONIALS */}
      <section className="mb-12 text-center">
        <h2 className="text-2xl font-bold mb-6">Client Results</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            "Lost 8kg in 6 weeks 🔥",
            "Built muscle and confidence 💪",
            "Finally stayed consistent for 3 months ✅",
          ].map((text, i) => (
            <Card key={i} className="rounded-2xl shadow">
              <CardContent className="p-4">{text}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE ME */}
      <section className="text-center mb-12">
        <h2 className="text-2xl font-bold mb-4">Why Choose Me?</h2>
        <p className="max-w-xl mx-auto text-gray-600">
          I help you lose fat, build muscle, and stay consistent with simple, effective training and accountability.
        </p>
      </section>

      {/* LEAD MAGNET */}
      <section className="text-center mb-12 bg-white p-6 rounded-2xl shadow">
        <h2 className="text-2xl font-bold mb-3">Get a Free Workout Plan</h2>
        <p className="text-gray-600 mb-4">Message me on WhatsApp to receive your free starter program.</p>
        <a href={whatsappLink} target="_blank">
          <Button>Get Free Plan</Button>
        </a>
      </section>

      {/* CONTACT */}
      <section className="text-center">
        <h2 className="text-2xl font-bold mb-4">Contact Me</h2>
        <p>Phone: 0785327839</p>
        <p>Email: michaelmunyoki551@gmail.com</p>
      </section>
    </div>
  );
}

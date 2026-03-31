import React, { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";

const ImpactSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });
  const Counter = ({ target, label }) => {
    const [count, setCount] = useState(0);
    useEffect(() => {
      if (inView) {
        let start = 0;
        const end = target;
        if (start === end) return;
        const duration = 2000;
        const increment = end / (duration / 10);

        const timer = setInterval(() => {
          start += increment;
          if (start >= end) {
            setCount(end);
            clearInterval(timer);
          } else {
            setCount(Math.ceil(start));
          }
        }, 10);
        return () => clearInterval(timer);
      }
    }, [inView, target]);
    return (
      <div className="text-center">
        <p className="text-5xl font-bold text-white">
          {count.toLocaleString("en-IN")}+
        </p>
        <p className="text-blue-200 mt-2">{label}</p>
      </div>
    );
  };
  return (
    <section id="impact" className="py-20 bg-blue-800">
      <div ref={ref} className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          <Counter target={5000} label="Lives Touched" />
          <Counter target={150} label="Scholarships Granted" />
          <Counter target={25} label="Villages Supported" />
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;

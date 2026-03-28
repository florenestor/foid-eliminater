import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";

export default function FoidClicker() {
  const [foidsEliminated, setFoidsEliminated] = useState(0);
  const [power, setPower] = useState(1);
  const [auto, setAuto] = useState(0);
  const [bossHP, setBossHP] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const [multiplier, setMultiplier] = useState(1);
  const [critChance, setCritChance] = useState(0);
  const [critPower, setCritPower] = useState(2);

  // Auto eliminator
  useEffect(() => {
    const interval = setInterval(() => {
      setFoidsEliminated((f) => f + auto * multiplier);
    }, 1000);
    return () => clearInterval(interval);
  }, [auto, multiplier]);

  // Save system
  useEffect(() => {
    const save = JSON.stringify({ foidsEliminated, power, auto, multiplier, critChance, critPower });
    localStorage.setItem("foid-save", save);
  }, [foidsEliminated, power, auto, multiplier, critChance, critPower]);

  // Load system
  useEffect(() => {
    const save = localStorage.getItem("foid-save");
    if (save) {
      const data = JSON.parse(save);
      setFoidsEliminated(data.foidsEliminated || 0);
      setPower(data.power || 1);
      setAuto(data.auto || 0);
      setMultiplier(data.multiplier || 1);
      setCritChance(data.critChance || 0);
      setCritPower(data.critPower || 2);
    }
  }, []);

  const clickFoid = () => {
    let damage = power * multiplier;
    let isCrit = Math.random() < critChance;

    if (isCrit) damage *= critPower;

    if (bossHP > 0) {
      setBossHP((hp) => Math.max(0, hp - damage));
      if (bossHP - damage <= 0) {
        setFoidsEliminated((f) => f + 50);
      }
    } else {
      setFoidsEliminated((f) => f + damage);
    }

    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 400);
  };

  const spawnBoss = () => {
    setBossHP(100);
  };

  const upgradePowerCost = power * 10;
  const upgradeAutoCost = (auto + 1) * 25;
  const multiplierCost = multiplier * 100;
  const critChanceCost = (critChance + 0.05) * 200;
  const critPowerCost = critPower * 150;

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-6 text-white bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://static.toiimg.com/thumb/msid-126174538,imgsize-462138,width-400,resizemode-4/braden-clavicular-via-braden-clavicular-kick.jpg')",
      }}
    >
      <motion.h1 className="text-4xl font-bold mb-6">
        Foid Eliminator ULTRA
      </motion.h1>

      <Card className="bg-black/70 backdrop-blur w-full max-w-md rounded-2xl">
        <CardContent className="p-6 flex flex-col items-center gap-4">
          <div className="text-2xl text-white">Foids Eliminated: {foidsEliminated}</div>

          {bossHP > 0 && (
            <div className="text-red-400">Boss HP: {bossHP}</div>
          )}

          <Button className="text-lg px-6 py-4" onClick={clickFoid}>
            Eliminate Foid
          </Button>

          <Button variant="destructive" onClick={spawnBoss}>
            Spawn Boss
          </Button>

          <div className="w-full flex flex-col gap-3 mt-4">
            <Button onClick={() => foidsEliminated >= upgradePowerCost && (setFoidsEliminated(f => f - upgradePowerCost), setPower(p => p + 1))}>
              Power ({upgradePowerCost})
            </Button>

            <Button onClick={() => foidsEliminated >= upgradeAutoCost && (setFoidsEliminated(f => f - upgradeAutoCost), setAuto(a => a + 1))}>
              Auto ({upgradeAutoCost})
            </Button>

            <Button onClick={() => foidsEliminated >= multiplierCost && (setFoidsEliminated(f => f - multiplierCost), setMultiplier(m => m + 1))}>
              Multiplier x{multiplier} ({multiplierCost})
            </Button>

            <Button onClick={() => foidsEliminated >= critChanceCost && (setFoidsEliminated(f => f - critChanceCost), setCritChance(c => c + 0.05))}>
              Crit Chance ({critChanceCost.toFixed(0)})
            </Button>

            <Button onClick={() => foidsEliminated >= critPowerCost && (setFoidsEliminated(f => f - critPowerCost), setCritPower(c => c + 1))}>
              Crit Power x{critPower} ({critPowerCost})
            </Button>
          </div>

          <div className="text-sm opacity-80 text-white">
            Power: {power} | Auto: {auto}/sec | Multiplier: x{multiplier} | Crit: {(critChance*100).toFixed(0)}%
          </div>
        </CardContent>
      </Card>

      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed bottom-10 text-xl font-bold text-green-400"
          >
            +FOID ELIMINATED!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

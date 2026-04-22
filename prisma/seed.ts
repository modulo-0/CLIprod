import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // 1. Nettoyage
  await prisma.exercise.deleteMany({})
  await prisma.message.deleteMany({})
  await prisma.course.deleteMany({})

  const courses = [
    {
      title: "Analyse Mathématique 📐",
      content: "Suites, fonctions, calcul différentiel et intégral. Fondamentaux pour l'ingénierie.",
      exercises: ["Calculer la limite de (sin x)/x quand x tend vers 0", "Dériver f(x) = ln(x^2 + 1)"]
    },
    {
      title: "Électronique Numérique ⚡",
      content: "Portes logiques, algèbre de Boole, bascules et circuits combinatoires.",
      exercises: ["Simplifier l'expression A.B + A.B'", "Dessiner le schéma d'une porte XOR avec des portes NAND"]
    },
    {
      title: "Réseaux Informatiques 🌐",
      content: "Modèle OSI, protocoles TCP/IP, adressage IP et routage.",
      exercises: ["Quelle est la différence entre TCP et UDP ?", "Calculer le masque de sous-réseau pour 50 hôtes"]
    },
    {
      title: "Développement Web Fullstack 💻",
      content: "Architecture modern avec Next.js 16, APIs REST et bases de données temps réel.",
      exercises: ["Expliquer le concept de Server Components", "Créer une route API dynamique dans Next.js"]
    }
  ]

  for (const c of courses) {
    await prisma.course.create({
      data: {
        title: c.title,
        content: c.content,
        exercises: {
          create: c.exercises.map(ex => ({ title: ex, content: `Exercice pratique sur : ${ex}` }))
        }
      }
    })
  }

  console.log('Système Ingénierie initialisé ! 🚀')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

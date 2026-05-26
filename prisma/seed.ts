import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const password = bcrypt.hashSync('password123', 10)

  await prisma.user.upsert({
    where: { email: 'contact@mbk-construction.fr' },
    update: {},
    create: {
      email: 'contact@mbk-construction.fr',
      password,
      nom: 'Ben Kahla',
      prenom: 'Mohamed',
      telephone: '+33 1 23 45 67 89',
      adresse: '123 Rue des Artisans',
      ville: 'Paris',
      codePostal: '75000',
      type: 'B2B',
      entreprise: 'MBK - Société Mohamed Ben Kahla',
      siret: '12345678901234',
      creditBalance: 50000,
    }
  })

  await prisma.user.upsert({
    where: { email: 'client@test.fr' },
    update: {},
    create: {
      email: 'client@test.fr',
      password,
      nom: 'Dupont',
      prenom: 'Jean',
      telephone: '+33 6 12 34 56 78',
      adresse: '456 Avenue de la République',
      ville: 'Paris',
      codePostal: '75011',
      type: 'B2C',
    }
  })

  const categories = [
    { nom: 'Granulats', description: 'Sable, gravier, concassé pour tous vos travaux', icone: '⛰️', ordre: 1 },
    { nom: 'Ciments & Liants', description: 'Ciment, chaux, plâtre pour maçonnerie', icone: '🏗️', ordre: 2 },
    { nom: 'Briques & Parpaings', description: 'Blocs béton, briques, hourdis', icone: '🧱', ordre: 3 },
    { nom: 'Carrelage & Revêtements', description: 'Carreaux, dallages, pavés', icone: '📐', ordre: 4 },
    { nom: 'Fer & Acier', description: 'Ronds à béton, treillis soudé, poutrelles', icone: '⚙️', ordre: 5 },
    { nom: 'Outillage & Équipement', description: 'Outils, échafaudages, brouettes', icone: '🔧', ordre: 6 },
  ]

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { id: cat.ordre },
      update: cat,
      create: cat,
    })
  }

  const products = [
    { nom: 'Sable à maçonner (0/4)', description: 'Sable fin pour maçonnerie et enduits. Idéal pour la préparation de mortier.', prix: 35.00, unite: 'tonne', stock: 500, categoryId: 1, featured: true },
    { nom: 'Gravier concassé (10/20)', description: 'Gravier concassé pour béton armé et fondations. Haute résistance.', prix: 28.00, unite: 'tonne', stock: 400, categoryId: 1, featured: true },
    { nom: 'Mélange béton (0/32)', description: 'Tout-venant pour béton de fondation et dallages. Prêt à l\'emploi.', prix: 25.00, unite: 'tonne', stock: 600, categoryId: 1, featured: false },
    { nom: 'Ciment Portland CEM II 32.5R', description: 'Ciment gris pour usage courant. Convient pour tous types de travaux.', prix: 8.50, unite: 'sac (25kg)', stock: 1000, categoryId: 2, featured: true },
    { nom: 'Chaux hydraulique NHL 3.5', description: 'Chaux naturelle pour restauration et enduits traditionnels.', prix: 12.00, unite: 'sac (25kg)', stock: 300, categoryId: 2, featured: false },
    { nom: 'Parpaing creux 20x20x50', description: 'Bloc béton creux pour murs porteurs et cloisons.', prix: 2.50, unite: 'unité', stock: 2000, categoryId: 3, featured: true },
    { nom: 'Brique plâtrière', description: 'Brique en terre cuite pour cloisons intérieures et doublages.', prix: 1.80, unite: 'unité', stock: 3000, categoryId: 3, featured: false },
    { nom: 'Carreau grès cérame 60x60', description: 'Carrelage grès cérame émaillé pour sols intérieurs. Finition brillante.', prix: 22.00, unite: 'm²', stock: 500, categoryId: 4, featured: true },
    { nom: 'Pavé autobloquant 10x20', description: 'Pavé béton pour allées et terrasses. Résistance piétonne.', prix: 18.00, unite: 'm²', stock: 800, categoryId: 4, featured: false },
    { nom: 'Rond à béton HA 12mm', description: 'Acier haute adhérence pour ferraillage de béton armé.', prix: 1.20, unite: 'mètre', stock: 2000, categoryId: 5, featured: true },
    { nom: 'Treillis soudé ST 10', description: 'Treillis soudé pour dallages et chapes. Maille 20x20 cm.', prix: 35.00, unite: 'panneau', stock: 400, categoryId: 5, featured: false },
    { nom: 'Brouette gravitaire 80L', description: 'Brouette professionnelle en acier avec pneu gonflable.', prix: 89.00, unite: 'unité', stock: 50, categoryId: 6, featured: false },
    { nom: 'Échafaudage roulant alu 2m', description: 'Échafaudage aluminium 2m de hauteur. Conforme aux normes de sécurité.', prix: 450.00, unite: 'unité', stock: 20, categoryId: 6, featured: false },
    { nom: 'Sable filtrant (0/2)', description: 'Sable lavé pour filtration et assainissement.', prix: 32.00, unite: 'tonne', stock: 350, categoryId: 1, featured: false },
    { nom: 'Mortier colle carrelage', description: 'Mortier-colle flexible pour carrelage intérieur/extérieur.', prix: 15.00, unite: 'sac (25kg)', stock: 250, categoryId: 2, featured: true },
  ]

  for (const product of products) {
    await prisma.product.create({ data: product })
  }

  console.log('✅ Base de données initialisée avec succès !')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  const { category, size, exclusions } = req.body

  // Lógica de sorteio
  const excludedTeams = exclusions ? exclusions.split(',').map(t => t.trim()) : []

  const availableShirts = await prisma.shirt.findMany({
    where: {
      category,
      size,
      stock: { gt: 0 },
      NOT: {
        team: { in: excludedTeams }
      }
    }
  })

  if (availableShirts.length === 0) {
    return res.status(400).json({ message: 'Nenhuma camisa disponível com os critérios selecionados' })
  }

  const randomIndex = Math.floor(Math.random() * availableShirts.length)
  const selectedShirt = availableShirts[randomIndex]

  // Decrementar estoque
  await prisma.shirt.update({
    where: { id: selectedShirt.id },
    data: { stock: { decrement: 1 } }
  })

  res.status(200).json({ shirt: selectedShirt })
}
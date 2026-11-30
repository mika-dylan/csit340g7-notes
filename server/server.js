import express from 'express'
import cors from 'cors'
import { createClient } from '@supabase/supabase-js'
 
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SECRET_KEY
)
 
const app = express()
app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())
app.get('/notes', async (req, res) => {
  const { data, error } = await supabase.from('notes').select().order('id')
  if (error) {
    return res.status(500).json({ error: error.message })
  }
  res.json(data)
})

app.post('/notes', async (req, res) => {
  const title = req.body.title?.trim() || ''
  const body = req.body.body?.trim() || ''
  if (!title || !body) {
    return res.status(400).json({ error: 'Title and body are required' })
  }

  const { data, error } = await supabase
    .from('notes')
    .insert({ title, body })
    .select()
    .single()
  if (error) {
    return res.status(500).json({ error: error.message })
  }
  res.status(201).json(data)
})

app.delete('/notes/:id', async (req, res) => {
  const { error } = await supabase
    .from('notes')
    .delete()
    .eq('id', req.params.id)
  if (error) {
    return res.status(500).json({ error: error.message })
  }
  res.status(204).end()
})
 
app.listen(3000, (error) => {
  if (error) throw error
  console.log('Server running at http://localhost:3000')
})
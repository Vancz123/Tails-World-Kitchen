import express from 'express'
import bodyParser from 'body-parser'
import routes from './routes/index.js'
import { restoreTestAccounts } from './data/store.js'

const restoredAccounts = restoreTestAccounts()
if (restoredAccounts > 0) {
  console.log(`Contas de teste repostas: ${restoredAccounts}.`)
}

const app = express()
const port = process.env.PORT || 3000

app.use(bodyParser.json({ limit: '8mb' }))
app.use('/api', routes)

app.listen(port, () => {
  console.log(`API Tails' World Kitchen disponível em http://localhost:${port} Teehee!`)
})

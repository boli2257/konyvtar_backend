import express, { json } from 'express'
const PORT = 8000
const app = express()
app.use(json())

let books = [
    { id: 1, title: "Egri csillagok", author: "Gárdonyi Géza", available: 3 },
    { id: 2, title: "Pál utcai fiúk", author: "Molnár Ferenc", available: 2 },
    { id: 3, title: "Tüskevár", author: "Fekete István", available: 4 },
    { id: 4, title: "Harry Potter", author: "J K Rowling", available: 0 }
];
//1. feladat.
app.get("/books", (req, res) => {
    res.status(200).json(books)
})
//2.feladat.

app.post("/books", (req, res) => {
    const { title, author, available } = req.body
    const lastId = books.at(-1).id
    const newbook = { id: lastId + 1, title, author, available }
    books.push(newbook)
    res.status(201).json({ msg: "Könyv hozzáadva!" })
})
//3. feladat

app.delete("/books/:id", (req, res) => {
    const { id } = req.params
    const bookIndex = books.findIndex(obj => obj.id == id)
    if (bookIndex == -1) {
        return res.status(404).json({ msg: "Nem található a könyv!" })
    }
    books = books.filter(obj => obj.id != id)
    res.status(200).json({ msg: "A könyv eltávolítva!" })
})
//4.feladat
app.patch("/books/borrow/:id", (req, res) => {
    const { id } = req.params
    const bookIndex = books.findIndex(obj => obj.id == +id)
    const book = books.find(obj => obj.id == id)
    if (bookIndex == -1) {
        return res.status(404).json({ msg: "Nem található a könyv!" })
    } else if (book.available <= 0) {
        return res.status(400).json({ msg: "Nincs több elérhető példány!" })
    } else {
        book.available--
        const message = `Kikölcsönözve ${book.title}`
        return res.status(200).json({ message, available: book.available })
    }
})
//5. feladat

app.patch("/books/return /:id", (req, res) => {
    const { id } = req.params
    const bookIndex = books.findIndex(obj => obj.id == +id)
    const book = books.find(obj => obj.id == id)
    if (bookIndex == -1) {
        return res.status(404).json({ msg: "Nem található a könyv!" })
    }else{
        book.available++
        const msg = `Visszahozva: ${book.title}`
        return res.status(200).json({ msg, available: book.available })
    }
})
//6. feladat
app.get("/books/available", (req, res) => {
    const available = books.reduce((acc,book)=>acc+=book.available,0)
    if (available == 0) {
        return res.status(200).json({ msg: "Jelenleg nincs elérhető könyv" })
    }else{
        const availablebooks = []
        books.map(obj=>obj.available>0?availablebooks.push(obj):null)
        return res.status(200).json(availablebooks)
    }
})
app.listen(PORT, () => console.log(`server listening on port ${PORT}`))

/*
PATCH  (visszahozás)
Ha a könyv nem létezik → 404, válasz: { msg: "Nincs ilyen könyv!" }
Ha sikeres → 200, válasz: { msg: "Visszahozva: <cím>", available: új_darabszám }

GET 
Ha nincs elérhető könyv → 200, válasz: { msg: "Jelenleg nincs elérhető könyv!" }
Ha van → 200, válasz: az összes elérhető könyv JSON formátumban.
*/
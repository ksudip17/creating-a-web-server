# 🌐 Simple Node.js Web Server

A lightweight, efficient web server built with vanilla Node.js that serves static files using streams. No frameworks, no dependencies - just pure Node.js!

## 🚀 What Does It Do?

This server serves HTML, CSS, JavaScript, images, and other static files from the `public` folder. Think of it as a mini version of Apache or Nginx, but written in just 22 lines of code!

## ✨ Features

- **📁 Static File Serving** - Automatically serves any file from the `public` directory
- **⚡ Stream-Based** - Uses Node.js streams for efficient memory usage (great for large files!)
- **🛡️ Error Handling** - Gracefully handles missing files without crashing
- **🔌 Simple Routing** - Homepage (`/`) serves `index.html`, everything else maps to files in `public/`

## 🏃 Quick Start

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd creating-web-server
   ```

2. **Run the server**
   ```bash
   node app.js
   ```

3. **Open your browser**
   ```
   http://localhost:8080
   ```

That's it! 🎉

## 📂 Project Structure

```
creating-web-server/
├── app.js              # Main server file
├── package.json        # Project metadata
└── public/             # Static files directory
    ├── index.html      # Homepage
    ├── about.html      # About page
    ├── services.html   # Services page
    ├── style.css       # Styles
    ├── script.js       # Client-side JavaScript
    ├── webserver.png   # Image asset
    └── favicon.ico     # Favicon
```

## 🔧 How It Works

```javascript
// 1. Create HTTP server
const server = http.createServer(async(req, res) => {
    // 2. Check what file was requested
    if(req.url === '/') {
        // Serve homepage
        const readStream = await createReadStream('./public/index.html');
        readStream.pipe(res);
    } else {
        // Serve requested file
        const readStream = await createReadStream(`./public/${req.url}`);
        readStream.pipe(res);
    }
});

// 3. Listen on port 8080
server.listen(8080, "0.0.0.0");
```

### The Magic Behind It ✨

1. **Browser requests** a file (e.g., `/style.css`)
2. **Server reads** the file from `./public/style.css`
3. **Stream pipes** the file content directly to the browser
4. **Browser receives** and displays the content

> **Why streams?** Instead of loading entire files into memory, streams send data in small chunks - like drinking from a fountain instead of filling a bucket first!

## 🎯 Key Concepts

| Concept | Explanation |
|---------|-------------|
| **HTTP Server** | Listens for browser requests and sends responses |
| **Streams** | Reads files in chunks for better memory efficiency |
| **Routing** | Maps URLs to files (`/` → `index.html`, `/about.html` → `about.html`) |
| **Error Handling** | Catches missing files and sends "Not Found!" |

## 🌟 Example Request Flow

```
Browser                          Server
   │                               │
   │  GET /                        │
   │──────────────────────────────>│
   │                               │ Read index.html
   │  <html>...</html>             │
   │<──────────────────────────────│
   │                               │
   │  GET /style.css               │
   │──────────────────────────────>│
   │                               │ Read style.css
   │  body { ... }                 │
   │<──────────────────────────────│
   │                               │
   │  GET /webserver.png           │
   │──────────────────────────────>│
   │                               │ Stream image
   │  [binary data...]             │
   │<──────────────────────────────│
```

## 🛠️ Customization

**Change the port:**
```javascript
server.listen(3000, "0.0.0.0");  // Now runs on port 3000
```

**Add more pages:**
Just drop HTML files into the `public/` folder - they'll be automatically accessible!

## 📚 What I Learned

- Building HTTP servers from scratch with Node.js
- Working with file streams for efficient I/O
- Handling async operations with `async/await`
- Basic routing and error handling
- Serving static assets without frameworks

## 🤝 Contributing

Feel free to fork, improve, and submit pull requests!

## 📝 License

ISC

---

**Built with ❤️ using vanilla Node.js** - No Express, no frameworks, just pure Node.js magic! ✨

import { ChevronDown, Search, ShoppingCart, Heart, LogOut } from "lucide-react";
import { Sidebar } from "@/components/Sidebar";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex text-foreground font-sans overflow-hidden">
      <Sidebar />

      {/* Order History Panel (Left Inner) */}
      <div className="w-72 border-r border-card-border bg-card/20 backdrop-blur-md h-screen overflow-y-auto hide-scrollbar p-6 flex flex-col gap-6 flex-shrink-0">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center">
            <img src="https://i.pravatar.cc/150?img=11" alt="User" className="w-full h-full rounded-full" />
          </div>
          <h2 className="font-display font-medium text-lg">Order History</h2>
        </div>

        {/* Order Items */}
        {[
          { title: "Doo Ware", desc: "Sneaker", status: "Delivered", color: "bg-indigo-500" },
          { title: "Onlroll", desc: "Running", status: "In Transit", color: "bg-emerald-500" },
          { title: "Dortail f0y2", desc: "Casual", status: "Processing", color: "bg-purple-500" },
        ].map((order, i) => (
          <div key={i} className="glass-panel rounded-2xl p-4 flex flex-col gap-3 relative overflow-hidden group hover:border-primary/50 transition-colors">
            <div className={`absolute top-0 right-0 w-16 h-16 ${order.color} blur-[30px] opacity-20 group-hover:opacity-40 transition-opacity`}></div>
            <h3 className="font-display font-medium">{order.title}</h3>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
              {order.desc}
            </div>
            <div className="flex items-center justify-between mt-2">
              <div className="text-xs font-medium text-foreground/80">{order.status}</div>
              <button className="text-xs bg-white/5 hover:bg-white/10 px-2 py-1 rounded-md transition-colors flex items-center gap-1">
                More <ChevronDown className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      <main className="flex-1 h-screen overflow-y-auto p-8 flex flex-col gap-8 hide-scrollbar relative">
        {/* Ambient background glow */}
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full pointer-events-none"></div>

        {/* Header */}
        <header className="flex items-center justify-between w-full">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 border-2 border-primary rounded-sm flex items-center justify-center">
              <div className="w-2 h-2 bg-primary"></div>
            </div>
            <h1 className="text-xl font-display font-semibold tracking-wide">Alc Commerce</h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="bg-card/40 border border-card-border focus:border-primary/50 outline-none rounded-full py-2 pl-10 pr-4 text-sm w-64 transition-all"
              />
            </div>
            <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-5 py-2 rounded-full text-sm font-medium flex items-center gap-2 transition-all neon-shadow">
              <ShoppingCart className="w-4 h-4" />
              Add to Cart
            </button>
          </div>
        </header>

        {/* Hero Product Carousel */}
        <div className="flex gap-6 h-[340px]">
          <div className="flex-1 glass-panel rounded-3xl relative overflow-hidden group cursor-pointer">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <img src="/images/sneaker-1.png" alt="Sneaker" className="w-full h-full object-cover mix-blend-screen scale-105 group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute bottom-6 left-6 right-6">
              <h2 className="text-4xl font-display font-bold text-white drop-shadow-md">Aiordlarc</h2>
              <div className="text-2xl font-light text-white/80 mt-1">$180.00</div>
            </div>
          </div>
          
          <div className="w-64 glass-panel rounded-3xl relative overflow-hidden group cursor-pointer">
            <img src="/images/sneaker-2.png" alt="Sneaker" className="w-full h-full object-cover mix-blend-screen group-hover:scale-110 transition-transform duration-700" />
          </div>
          <div className="w-64 glass-panel rounded-3xl relative overflow-hidden group cursor-pointer hidden xl:block">
            <img src="/images/sneaker-3.png" alt="Sneaker" className="w-full h-full object-cover mix-blend-screen group-hover:scale-110 transition-transform duration-700" />
          </div>
        </div>

        {/* Product Details & Bottom Row */}
        <div className="flex gap-8">
          {/* Main info & actions */}
          <div className="flex-1 flex flex-col gap-6">
            <div className="flex items-center gap-4">
              <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-full text-sm font-medium transition-all neon-shadow">
                Add to Cart
              </button>
              <button className="bg-card border border-card-border hover:border-primary/50 px-6 py-3 rounded-full text-sm font-medium transition-all">
                Size Selection
              </button>
              <button className="w-12 h-12 flex items-center justify-center bg-card border border-card-border hover:border-pink-500/50 hover:text-pink-500 rounded-full transition-all text-muted-foreground">
                <Heart className="w-5 h-5" />
              </button>
              
              <div className="ml-auto flex items-center gap-3 glass-panel px-4 py-2 rounded-full">
                <span className="text-sm font-medium">Color Options</span>
                <div className="flex gap-2">
                  <div className="w-5 h-5 rounded-full bg-purple-500 border-2 border-background ring-1 ring-purple-500 cursor-pointer"></div>
                  <div className="w-5 h-5 rounded-full bg-blue-500 cursor-pointer"></div>
                  <div className="w-5 h-5 rounded-full bg-emerald-500 cursor-pointer"></div>
                </div>
              </div>
            </div>

            {/* Bottom Grid */}
            <div className="grid grid-cols-3 gap-6 mt-4">
              <div className="glass-panel rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-primary"><ShoppingCart className="w-4 h-4"/></span>
                  <h3 className="font-medium text-sm">Nadno</h3>
                </div>
                <div className="h-32 relative rounded-xl overflow-hidden bg-background/50">
                  <img src="/images/sneaker-2.png" className="absolute inset-0 w-full h-full object-cover mix-blend-screen" />
                </div>
              </div>

              <div className="glass-panel rounded-2xl p-4 flex flex-col gap-3">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-purple-400"><LogOut className="w-4 h-4"/></span>
                  <h3 className="font-medium text-sm">Oojlat</h3>
                </div>
                {['Cortax', 'Sous bude', 'Eclvor'].map((item, i) => (
                  <div key={i} className="flex justify-between items-center text-sm border-b border-card-border/50 pb-2 last:border-0 last:pb-0">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary/50"></span>
                      {item}
                    </span>
                    <span className="text-xs">--</span>
                  </div>
                ))}
              </div>

              <div className="glass-panel rounded-2xl p-4 flex flex-col gap-3">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-pink-400"><Heart className="w-4 h-4"/></span>
                  <h3 className="font-medium text-sm">Wishlist</h3>
                </div>
                {['Colritax', 'Eclss breda', 'Eriox'].map((item, i) => (
                  <div key={i} className="flex justify-between items-center text-sm border-b border-card-border/50 pb-2 last:border-0 last:pb-0">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-pink-500/50"></span>
                      {item}
                    </span>
                    <span className="text-xs">--</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel - Product Config */}
          <div className="w-64 glass-panel rounded-3xl p-6 flex flex-col gap-6">
            <h3 className="font-display font-medium text-lg">Alist lutrs</h3>
            
            <div className="space-y-4">
              <div>
                <label className="text-xs text-muted-foreground mb-1.5 block">Center tor</label>
                <div className="bg-background/50 border border-card-border rounded-xl px-3 py-2 text-sm flex justify-between items-center cursor-pointer">
                  <span>Moor Qococion</span>
                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                </div>
              </div>
              
              <div>
                <label className="text-xs text-muted-foreground mb-1.5 block">Doitdoor</label>
                <div className="bg-background/50 border border-card-border rounded-xl p-1 flex">
                  <button className="flex-1 bg-primary text-primary-foreground rounded-lg py-1.5 text-sm font-medium shadow-sm">DOO</button>
                  <button className="flex-1 text-muted-foreground rounded-lg py-1.5 text-sm font-medium hover:text-foreground">E</button>
                </div>
              </div>

              <div>
                <label className="text-xs text-muted-foreground mb-1.5 block">Color Options</label>
                <div className="bg-background/50 border border-card-border rounded-xl px-3 py-2 text-sm flex justify-between items-center cursor-pointer">
                  <span>Coosau toos</span>
                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                </div>
              </div>
              
              <div className="pt-2">
                <div className="h-1 bg-card-border rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-2/3 rounded-full relative">
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-md"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}

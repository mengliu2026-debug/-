import { useState } from "react";
import { initialWords } from "./data/words";
import { Word } from "./types";
import { getWordDetails } from "./lib/gemini";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card";
import { Progress } from "./components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Badge } from "./components/ui/badge";
import { Input } from "./components/ui/input";
import { ScrollArea } from "./components/ui/scroll-area";
import { BookOpen, Sparkles, LayoutDashboard, Plus, Search, Trash2, Rocket, ChevronRight, Brain, Heart, Star, Cloud, Sun } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [words, setWords] = useState<Word[]>(initialWords);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedWord, setSelectedWord] = useState<Word | null>(null);
  const [loading, setLoading] = useState(false);
  const [newWord, setNewWord] = useState("");

  const filteredWords = words.filter(w => 
    w.term.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddWord = async (term: string) => {
    if (!term.trim()) return;
    const wordExists = words.find(w => w.term.toLowerCase() === term.toLowerCase());
    if (wordExists) return;

    const newWordObj: Word = {
      id: Math.random().toString(36).substr(2, 9),
      term: term.trim(),
      proficiency: 0,
      category: "新奇点子",
    };

    setWords([...words, newWordObj]);
    setNewWord("");
  };

  const handleSelectWord = async (word: Word) => {
    setSelectedWord(word);
    if (!word.definition) {
      setLoading(true);
      const details = await getWordDetails(word.term);
      if (details) {
        setWords(prev => prev.map(w => 
          w.id === word.id ? { ...w, ...details } : w
        ));
        setSelectedWord({ ...word, ...details });
      }
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFDF0] font-sans text-sky-900 overflow-x-hidden relative">
      {/* Decorative Ornaments */}
      <div className="absolute top-10 left-10 text-yellow-200 opacity-50 blur-sm -z-0">
        <Sun className="w-32 h-32 rotate-12" />
      </div>
      <div className="absolute bottom-20 right-10 text-sky-100 opacity-50 blur-sm -z-0">
        <Cloud className="w-48 h-48" />
      </div>

      <div className="max-w-5xl mx-auto p-4 md:p-8 relative z-10">
        <header className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
          <div className="flex items-center gap-4">
            <motion.div 
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="bg-yellow-400 p-3 rounded-[2rem] shadow-lg shadow-yellow-200 text-white"
            >
              <Sparkles className="w-8 h-8" />
            </motion.div>
            <div>
              <h1 className="text-4xl font-display font-black tracking-tighter text-sky-600">小飞跃单词</h1>
              <p className="text-sky-300 font-bold flex items-center gap-1">
                <Heart className="w-3 h-3 fill-current" /> 每天进步一点点
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:flex-none">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-sky-200 w-5 h-5" />
              <Input 
                placeholder="找找看哪个单词..." 
                className="pl-12 bg-white border-4 border-sky-100 shadow-xl rounded-[2rem] h-12 text-lg focus:border-sky-300 transition-all font-bold"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button className="rounded-[2rem] h-12 px-6 bg-pink-400 hover:bg-pink-500 text-white gap-2 font-bold shadow-lg shadow-pink-100 border-b-4 border-pink-600 active:border-b-0 active:translate-y-1 transition-all">
              <Plus className="w-5 h-5" /> 新单词
            </Button>
          </div>
        </header>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="bg-sky-50 p-2 rounded-[2.5rem] border-4 border-white shadow-inner mb-12 h-auto flex flex-wrap justify-center md:justify-start gap-2">
            <TabsTrigger 
              value="dashboard" 
              className="px-8 py-3 rounded-[2rem] data-[state=active]:bg-white data-[state=active]:text-sky-600 data-[state=active]:shadow-md font-black text-lg transition-all"
            >
              <LayoutDashboard className="w-5 h-5 mr-2" /> 我的乐园
            </TabsTrigger>
            <TabsTrigger 
              value="library" 
              className="px-8 py-3 rounded-[2rem] data-[state=active]:bg-white data-[state=active]:text-amber-500 data-[state=active]:shadow-md font-black text-lg transition-all"
            >
              <BookOpen className="w-5 h-5 mr-2" /> 单词书架
            </TabsTrigger>
            <TabsTrigger 
              value="practice" 
              className="px-8 py-3 rounded-[2rem] data-[state=active]:bg-white data-[state=active]:text-pink-500 data-[state=active]:shadow-md font-black text-lg transition-all"
            >
              <Brain className="w-5 h-5 mr-2" /> 脑力大冒险
            </TabsTrigger>
          </TabsList>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ type: "spring", damping: 15 }}
            >
              <TabsContent value="dashboard" className="mt-0">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                  <motion.div whileHover={{ y: -5 }}>
                    <Card className="rounded-[2.5rem] border-4 border-sky-100 shadow-xl bg-white overflow-hidden p-2">
                      <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
                        <div>
                          <CardDescription className="font-bold text-sky-300">收集到的单词</CardDescription>
                          <CardTitle className="text-4xl font-display font-black text-sky-600">{words.length}</CardTitle>
                        </div>
                        <div className="w-12 h-12 bg-sky-50 rounded-2xl flex items-center justify-center text-sky-400">
                          <Star className="w-6 h-6 fill-current" />
                        </div>
                      </CardHeader>
                      <CardContent>
                        <Progress value={words.length * 5} className="h-4 bg-sky-50 rounded-full [&>div]:bg-sky-400" />
                      </CardContent>
                    </Card>
                  </motion.div>

                  <motion.div whileHover={{ y: -5 }}>
                    <Card className="rounded-[2.5rem] border-4 border-emerald-100 shadow-xl bg-white overflow-hidden p-2">
                      <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
                        <div>
                          <CardDescription className="font-bold text-emerald-300">像星星一样亮</CardDescription>
                          <CardTitle className="text-4xl font-display font-black text-emerald-600">
                            {words.filter(w => (w.proficiency || 0) >= 80).length}
                          </CardTitle>
                        </div>
                        <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-400">
                          <Rocket className="w-6 h-6" />
                        </div>
                      </CardHeader>
                      <CardContent>
                        <Progress value={45} className="h-4 bg-emerald-50 rounded-full [&>div]:bg-emerald-400" />
                      </CardContent>
                    </Card>
                  </motion.div>

                  <motion.div whileHover={{ y: -5 }}>
                    <Card className="rounded-[2.5rem] border-4 border-orange-100 shadow-xl bg-white overflow-hidden p-2">
                      <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
                        <div>
                          <CardDescription className="font-bold text-orange-300">连胜勋章</CardDescription>
                          <CardTitle className="text-4xl font-display font-black text-orange-500">12 天</CardTitle>
                        </div>
                        <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-400">
                          <Heart className="w-6 h-6 fill-current" />
                        </div>
                      </CardHeader>
                      <CardContent>
                        <Progress value={75} className="h-4 bg-orange-50 rounded-full [&>div]:bg-orange-400" />
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-6">
                    <h3 className="font-black text-2xl flex items-center gap-3 text-sky-800">
                      <div className="w-8 h-8 bg-sky-200 rounded-lg flex items-center justify-center">
                        <Plus className="w-5 h-5 text-sky-600" />
                      </div>
                      刚刚学到的
                    </h3>
                    <ScrollArea className="h-[450px]">
                      <div className="space-y-4 pr-4">
                        {words.map(word => (
                          <motion.div 
                            key={word.id}
                            layoutId={word.id}
                            onClick={() => handleSelectWord(word)}
                            className={`p-6 rounded-[2.5rem] shadow-lg transition-all cursor-pointer border-4 ${selectedWord?.id === word.id ? 'bg-white border-sky-400 scale-[1.02]' : 'bg-white border-white hover:border-sky-100'}`}
                          >
                            <div className="flex justify-between items-center mb-3">
                              <span className="font-black text-2xl text-sky-900">{word.term}</span>
                              <Badge className="bg-amber-100 text-amber-600 rounded-full font-black px-4 py-1 border-0">
                                {word.category}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-4">
                              <div className="flex-1">
                                <Progress value={word.proficiency} className="h-3 bg-sky-50 rounded-full" />
                              </div>
                              <span className="text-sm font-black text-sky-300 w-12">
                                {word.proficiency}%
                              </span>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </ScrollArea>
                  </div>

                  <div className="space-y-6">
                    <h3 className="font-black text-2xl text-sky-800 flex items-center gap-3">
                      <div className="w-8 h-8 bg-pink-100 rounded-lg flex items-center justify-center">
                        <Sparkles className="w-5 h-5 text-pink-500" />
                      </div>
                      单词变变变
                    </h3>
                    <Card className="border-4 border-sky-100 shadow-2xl bg-white rounded-[3rem] overflow-hidden min-h-[450px] flex flex-col items-center justify-center p-2 relative">
                      {/* Card internal decorations */}
                      <div className="absolute top-6 right-6 text-yellow-100">
                        <Star className="w-12 h-12 fill-current" />
                      </div>
                      
                      <CardContent className="p-10 w-full relative z-10">
                        {selectedWord ? (
                          <div className="space-y-8">
                            <div>
                              <motion.h2 
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                className="text-5xl font-display font-black mb-4 tracking-tight text-sky-600"
                              >
                                {selectedWord.term}
                              </motion.h2>
                              <div className="flex gap-3">
                                <Badge className="bg-sky-400 text-white rounded-xl px-4 py-1 border-0 shadow-md font-bold">{selectedWord.category}</Badge>
                                <Badge variant="outline" className="border-sky-100 text-sky-300 rounded-xl px-4 py-1 font-bold">超级能量 1级</Badge>
                              </div>
                            </div>

                            {loading ? (
                              <div className="space-y-4">
                                <div className="h-6 bg-sky-50 rounded-full w-full animate-pulse"></div>
                                <div className="h-6 bg-sky-50 rounded-full w-4/5 animate-pulse"></div>
                                <div className="h-32 bg-sky-50/50 rounded-[2rem] w-full mt-8 flex items-center justify-center">
                                  <Sparkles className="w-12 h-12 text-sky-100 animate-spin" />
                                </div>
                              </div>
                            ) : (
                              <>
                                <div className="space-y-3 bg-sky-50/50 p-6 rounded-[2rem] border-4 border-white shadow-inner">
                                  <h4 className="text-sm font-black uppercase tracking-widest text-sky-200">它是什意思？</h4>
                                  <p className="text-sky-800 leading-relaxed text-2xl font-black">
                                    {selectedWord.definition || "呼唤 AI 老师中..."}
                                  </p>
                                </div>

                                <div className="space-y-4">
                                  <h4 className="text-sm font-black uppercase tracking-widest text-sky-200">看我怎么用：</h4>
                                  <ul className="space-y-4">
                                    {selectedWord.examples?.map((ex, i) => (
                                      <motion.li 
                                        initial={{ x: -20, opacity: 0 }}
                                        animate={{ x: 0, opacity: 1 }}
                                        transition={{ delay: i * 0.1 }}
                                        key={i} 
                                        className="flex gap-4 text-sky-700 bg-white p-5 rounded-[2rem] border-4 border-sky-50/50 shadow-md transition-all hover:scale-[1.02]"
                                      >
                                        <div className="shrink-0 w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 font-bold">
                                          {i + 1}
                                        </div>
                                        <p className="font-bold text-lg leading-snug">{ex}</p>
                                      </motion.li>
                                    )) || (
                                      <li className="text-sky-200 font-bold italic text-center py-4">点点我，就有神奇例句！</li>
                                    )}
                                  </ul>
                                </div>
                              </>
                            )}
                          </div>
                        ) : (
                          <div className="text-center py-16">
                            <motion.div
                              animate={{ scale: [1, 1.1, 1] }}
                              transition={{ repeat: Infinity, duration: 3 }}
                              className="w-32 h-32 bg-sky-50 rounded-[3rem] mx-auto mb-8 flex items-center justify-center"
                            >
                              <BookOpen className="w-16 h-16 text-sky-200" strokeWidth={1.5} />
                            </motion.div>
                            <p className="text-sky-300 text-xl font-bold max-w-[280px] mx-auto leading-relaxed">
                              快从左边选一个你喜欢的单词，看看它的秘密！
                            </p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="library">
                <Card className="border-4 border-white shadow-2xl bg-white rounded-[3rem] overflow-hidden">
                   <div className="p-10 border-b-4 border-sky-50 bg-sky-50/20 flex flex-col md:flex-row md:items-center justify-between gap-8">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white rounded-2xl shadow-md flex items-center justify-center text-sky-400">
                        <BookOpen className="w-6 h-6" />
                      </div>
                      <h2 className="text-3xl font-display font-black text-sky-800">单词藏宝阁</h2>
                    </div>
                    <div className="flex gap-3">
                      <div className="relative">
                        <Plus className="absolute left-4 top-1/2 -translate-y-1/2 text-sky-200 w-5 h-5" />
                        <Input 
                          placeholder="想学新单词？打在这里..." 
                          className="bg-white border-4 border-sky-100 pl-12 rounded-full h-12 text-lg font-bold w-64 shadow-inner"
                          value={newWord}
                          onChange={(e) => setNewWord(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && handleAddWord(newWord)}
                        />
                      </div>
                      <Button className="rounded-full h-12 px-8 bg-sky-400 hover:bg-sky-500 text-white font-black shadow-lg border-b-4 border-sky-600 active:translate-y-1 active:border-b-0 transition-all" onClick={() => handleAddWord(newWord)}>添加</Button>
                    </div>
                  </div>
                  <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredWords.map(word => (
                      <motion.div 
                        whileHover={{ scale: 1.02 }}
                        key={word.id} 
                        className="p-6 flex items-center justify-between bg-white border-4 border-sky-50 rounded-[2.5rem] hover:border-sky-200 transition-all group shadow-sm hover:shadow-md"
                      >
                        <div className="flex items-center gap-6">
                          <div className="w-16 h-16 rounded-[2rem] bg-gradient-to-br from-white to-sky-50 border-4 border-white flex items-center justify-center font-black text-sky-600 text-3xl shadow-lg ring-4 ring-sky-50/50">
                            {word.term[0]}
                          </div>
                          <div>
                            <p className="font-black text-2xl text-sky-900 mb-1">{word.term}</p>
                            <div className="flex items-center gap-3">
                              <Badge className="bg-sky-50 text-sky-400 text-[10px] font-black tracking-widest px-3 py-0.5 border-0 rounded-full">{word.category}</Badge>
                              <div className="w-1.5 h-1.5 bg-sky-100 rounded-full"></div>
                              <span className="text-xs font-black text-sky-200">能量值: {word.proficiency}%</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Button variant="ghost" size="icon" className="rounded-2xl h-12 w-12 hover:bg-sky-50 hover:text-sky-600" onClick={() => { setActiveTab("dashboard"); handleSelectWord(word); }}>
                            <ChevronRight className="w-6 h-6" />
                          </Button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="practice">
                <div className="max-w-2xl mx-auto text-center py-20 space-y-12">
                  <div className="relative inline-block">
                    {/* Animated Aura */}
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
                      transition={{ repeat: Infinity, duration: 4 }}
                      className="absolute inset-0 bg-sky-400 blur-[100px] rounded-full scale-150"
                    ></motion.div>
                    
                    <motion.div 
                      whileHover={{ rotate: [0, -5, 5, 0] }}
                      className="relative bg-white p-16 rounded-[4rem] shadow-2xl border-8 border-sky-50"
                    >
                      <Brain className="w-32 h-32 text-sky-500 mx-auto" strokeWidth={1} />
                      <div className="absolute -top-4 -right-4 bg-yellow-400 p-4 rounded-full shadow-xl animate-bounce">
                        <Star className="w-8 h-8 text-white fill-current" />
                      </div>
                    </motion.div>
                  </div>
                  
                  <div className="space-y-6">
                    <h2 className="text-6xl font-display font-black tracking-tighter text-sky-800">魔法脑力大挑战</h2>
                    <p className="text-sky-400 text-2xl font-bold max-w-md mx-auto leading-relaxed">
                      AI 机器人已经为你准备好了<span className="text-pink-400 underline decoration-4 underline-offset-4">超级探险</span>，快来试试你记住了多少单词！
                    </p>
                  </div>
                  
                  <div className="flex flex-col items-center gap-10">
                    <Button className="rounded-[3rem] h-24 px-20 text-3xl font-black bg-gradient-to-r from-sky-400 to-indigo-400 hover:from-sky-500 hover:to-indigo-500 text-white shadow-2xl shadow-sky-200 border-b-8 border-indigo-700 active:translate-y-2 active:border-b-0 transition-all transform hover:scale-105 active:scale-95">
                      立即开始探险！
                    </Button>
                    
                    <div className="flex items-center gap-12 text-sky-200">
                      <div className="text-center group">
                        <p className="text-4xl font-display font-black text-sky-600 group-hover:scale-125 transition-transform">10</p>
                        <p className="text-xs uppercase font-black tracking-widest mt-1">个单词</p>
                      </div>
                      <div className="w-2 h-2 bg-sky-100 rounded-full"></div>
                      <div className="text-center group">
                        <p className="text-4xl font-display font-black text-sky-600 group-hover:scale-125 transition-transform">5</p>
                        <p className="text-xs uppercase font-black tracking-widest mt-1">分钟</p>
                      </div>
                      <div className="w-2 h-2 bg-sky-100 rounded-full"></div>
                      <div className="text-center group">
                        <p className="text-4xl font-display font-black text-sky-600 group-hover:scale-125 transition-transform">∞</p>
                        <p className="text-xs uppercase font-black tracking-widest mt-1">倍欢乐</p>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </motion.div>
          </AnimatePresence>
        </Tabs>

        {/* Footer */}
        <footer className="mt-20 py-10 border-t-4 border-sky-50 text-center">
           <p className="text-sky-200 font-black text-sm flex items-center justify-center gap-2">
             用 <Heart className="w-4 h-4 text-pink-300 fill-current" /> 和 AI 魔法为你打造
           </p>
        </footer>
      </div>
    </div>
  );
}

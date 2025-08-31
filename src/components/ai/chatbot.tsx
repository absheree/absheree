'use client';

import { useState, useRef, useEffect } from 'react';
import { Bot, Loader2, Send, User, X, CornerDownLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { chatbotAssistanceAction } from '@/app/actions';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const introductoryMessage: Message = {
    role: 'assistant',
    content: "Hello! I'm Absheree, your personal AI fashion assistant. How can I help you today? Feel free to ask for styling tips, product information, or help with finding the perfect outfit.",
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([introductoryMessage]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    const hasSeenPopup = localStorage.getItem('abshereeChatbotOpened');
    if (!hasSeenPopup) {
      const timer = setTimeout(() => {
        setIsOpen(true);
        localStorage.setItem('abshereeChatbotOpened', 'true');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    if (scrollAreaRef.current) {
        scrollAreaRef.current.scrollTo({
            top: scrollAreaRef.current.scrollHeight,
            behavior: 'smooth',
        });
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const response = await chatbotAssistanceAction({ message: input });

    setIsLoading(false);
    if ('error' in response && response.error) {
       toast({
        variant: "destructive",
        title: "Chat Error",
        description: response.error,
      })
    } else if (response.response) {
      const assistantMessage: Message = {
        role: 'assistant',
        content: response.response,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    }
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          size="icon"
          className="rounded-full h-16 w-16 bg-primary hover:bg-primary/90 shadow-2xl animate-pulse"
        >
          {isOpen ? <X className="h-8 w-8" /> : <Bot className="h-8 w-8" />}
          <span className="sr-only">Toggle Chat</span>
        </Button>
      </div>

      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-full max-w-sm">
          <div className="bg-card border shadow-2xl rounded-lg flex flex-col h-[60vh]">
            <header className="p-4 border-b flex items-center justify-between">
              <div className='flex items-center'>
                <Bot className="w-6 h-6 mr-2 text-primary"/>
                <h3 className="text-lg font-semibold">Absheree Assistant</h3>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="h-7 w-7">
                <X className="h-4 w-4" />
              </Button>
            </header>

            <ScrollArea className="flex-1" ref={scrollAreaRef}>
              <div className="p-4 space-y-4">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={cn(
                      'flex items-start gap-3',
                      message.role === 'user' ? 'justify-end' : ''
                    )}
                  >
                    {message.role === 'assistant' && (
                      <Avatar className="w-8 h-8">
                        <div className="w-full h-full flex items-center justify-center bg-primary text-primary-foreground">
                            <Bot className="w-5 h-5" />
                        </div>
                      </Avatar>
                    )}
                    <div
                      className={cn(
                        'p-3 rounded-lg max-w-xs text-sm',
                        message.role === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-secondary'
                      )}
                    >
                      {message.content}
                    </div>
                     {message.role === 'user' && (
                      <Avatar className="w-8 h-8">
                        <div className="w-full h-full flex items-center justify-center bg-muted text-muted-foreground">
                            <User className="w-5 h-5" />
                        </div>
                      </Avatar>
                    )}
                  </div>
                ))}
                {isLoading && (
                  <div className="flex items-start gap-3">
                     <Avatar className="w-8 h-8">
                        <div className="w-full h-full flex items-center justify-center bg-primary text-primary-foreground">
                            <Bot className="w-5 h-5" />
                        </div>
                      </Avatar>
                    <div className="p-3 rounded-lg bg-secondary">
                      <Loader2 className="w-5 h-5 animate-spin" />
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            <footer className="p-4 border-t">
              <form onSubmit={handleSubmit} className="relative">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask a question..."
                  className="pr-12"
                  disabled={isLoading}
                />
                <Button
                  type="submit"
                  size="icon"
                  className="absolute top-1/2 right-1.5 -translate-y-1/2 h-7 w-7"
                  disabled={isLoading}
                >
                  <Send className="h-4 w-4" />
                  <span className="sr-only">Send</span>
                </Button>
              </form>
            </footer>
          </div>
        </div>
      )}
    </>
  );
}

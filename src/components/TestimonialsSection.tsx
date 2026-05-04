import { MessageCircle, Repeat2, Heart, Bookmark, ArrowUp, MessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TwitterStats {
  comments: number;
  retweets: number;
  likes: number;
  bookmarks: number;
}

interface RedditStats {
  upvotes: number;
  comments: number;
}

interface Testimonial {
  name: string;
  handle: string;
  platform: 'twitter' | 'reddit';
  avatar: string;
  text: string;
  stats: TwitterStats | RedditStats;
}

function isTwitterStats(stats: TwitterStats | RedditStats): stats is TwitterStats {
  return 'likes' in stats;
}

const testimonials: Testimonial[] = [
  {
    name: "Gentleman Programming", handle: "@G_Programming", platform: "twitter",
    avatar: "/images/review-01.webp",
    text: "They were right #Hermes is a bomb, it sets up in two seconds and everything works. It even sends you audios via Telegram, the sexy one",
    stats: { comments: 20, retweets: 11, likes: 241, bookmarks: 121 }
  },
  {
    name: "Kartik", handle: "@1kartikkabadi1", platform: "twitter",
    avatar: "/images/review-02.webp",
    text: "This is why i love hermes agent. My openclaw had auto update turned on and I didn't even realise it was still installed. Because it was so hard to uninstall it, so i got compromised today. On the safe note, im good now. Rotated and secured everything, getting a new mac too. But this is why i love Hermes, it's just a million times better than openclaw.",
    stats: { comments: 1, retweets: 2, likes: 34, bookmarks: 26 }
  },
  {
    name: "Tony Simons", handle: "@tonysimons_", platform: "twitter",
    avatar: "/images/review-03.webp",
    text: "After using Hermes Agent the past couple of weeks, I can confidently say this is the best AI agent I've ever used. The setup was painless and the results speak for themselves.",
    stats: { comments: 5, retweets: 8, likes: 127, bookmarks: 44 }
  },
  {
    name: "Ok-Lock-9329", handle: "r/hermesagent", platform: "reddit",
    avatar: "/images/review-04.webp",
    text: "I hear a lot of headaches about the 'claws', so pretty happy with Hermes so far. I feel once you find that one LLM model that works for you, you kinda want to stick with it if you can.",
    stats: { upvotes: 18, comments: 9 }
  },
  {
    name: "Kevin Simback", handle: "@KSimback", platform: "twitter",
    avatar: "/images/review-05.webp",
    text: "I've been playing with Hermes agent all weekend and have to say that I'm truly impressed. It was about a 5-min install and I've had zero issues so far, excellent right out of the box. I've been feeding it all my crazy ideas just to see how it works and it has been fun!",
    stats: { comments: 30, retweets: 14, likes: 346, bookmarks: 360 }
  },
  {
    name: "Eric Xu (e/Mettā)", handle: "@xleaps", platform: "twitter",
    avatar: "/images/review-06.webp",
    text: "Friends don't let friends use OpenClaw.\n\nTry Hermes agent and thank me later.",
    stats: { comments: 29, retweets: 23, likes: 292, bookmarks: 40 }
  },
  {
    name: "The Boring Marketer", handle: "@boringmarketer", platform: "twitter",
    avatar: "/images/review-07.webp",
    text: "hermes feels fundamentally better than every other agent harness I've tested. it manages its own memory and it actually works. it proactively writes what it learns about you, searches your full conversation history, and compresses context intelligently when sessions get long.",
    stats: { comments: 12, retweets: 31, likes: 198, bookmarks: 87 }
  },
  {
    name: "Sarah Chen", handle: "@sarahcodes", platform: "twitter",
    avatar: "/images/review-08.webp",
    text: "Been using Hermes for 3 weeks. My inbox is finally manageable. The email management skill alone is worth it.",
    stats: { comments: 4, retweets: 7, likes: 89, bookmarks: 22 }
  },
  {
    name: "Marcus_Dev", handle: "r/LocalLLaMA", platform: "reddit",
    avatar: "/images/review-09.webp",
    text: "Compared to every other agent wrapper I've tried, this one actually respects your privacy. Local mode is excellent.",
    stats: { upvotes: 94, comments: 29 }
  },
  {
    name: "ProductHunt User", handle: "@ph_user", platform: "twitter",
    avatar: "/images/review-10.webp",
    text: "Zero to productive AI agent in under 2 minutes. Genuinely impressive onboarding.",
    stats: { comments: 3, retweets: 5, likes: 67, bookmarks: 18 }
  },
  {
    name: "Alex Volta", handle: "@alexvolta_ai", platform: "twitter",
    avatar: "/images/review-11.webp",
    text: "The persistent memory feature is what separates Hermes from everything else. It actually learns how I work.",
    stats: { comments: 8, retweets: 15, likes: 156, bookmarks: 54 }
  },
  {
    name: "DataNerd42", handle: "r/artificial", platform: "reddit",
    avatar: "/images/review-12.webp",
    text: "Open source + self-hostable + actually works? Rare combo. Running it locally on my M3 Mac with zero issues.",
    stats: { upvotes: 73, comments: 14 }
  },
];

function TwitterStatsRow({ stats }: { stats: TwitterStats }) {
  return (
    <div className="flex items-center gap-4 text-[13px]" style={{ color: '#B3A692' }}>
      <span className="flex items-center gap-1">
        <MessageCircle className="w-4 h-4" />
        {stats.comments}
      </span>
      <span className="flex items-center gap-1">
        <Repeat2 className="w-4 h-4" />
        {stats.retweets}
      </span>
      <span className="flex items-center gap-1">
        <Heart className="w-4 h-4 text-red-500" />
        {stats.likes}
      </span>
      <span className="flex items-center gap-1">
        <Bookmark className="w-4 h-4" />
        {stats.bookmarks}
      </span>
    </div>
  );
}

function RedditStatsRow({ stats }: { stats: RedditStats }) {
  return (
    <div className="flex items-center gap-4 text-[13px]" style={{ color: '#B3A692' }}>
      <span className="flex items-center gap-1">
        <ArrowUp className="w-4 h-4" style={{ color: '#f97316' }} />
        {stats.upvotes}
      </span>
      <span className="flex items-center gap-1">
        <MessageSquare className="w-4 h-4" />
        {stats.comments}
      </span>
    </div>
  );
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const twitterStats = isTwitterStats(testimonial.stats) ? testimonial.stats : null;
  const redditStats = !isTwitterStats(testimonial.stats) ? testimonial.stats : null;

  return (
    <div
      className={cn('break-inside-avoid mb-6 rounded-2xl border p-6 flex flex-col gap-3')}
      style={{ background: 'oklch(0.14 0.012 65)', borderColor: '#3A322A' }}
    >
      <div className="flex items-center gap-3">
        <img
          src={testimonial.avatar}
          alt=""
          className="w-10 h-10 rounded-full object-cover"
        />
        <div>
          <div className="font-semibold text-[15px]" style={{ color: '#ECE4D7' }}>{testimonial.name}</div>
          <div className="text-[13px]" style={{ color: '#B3A692' }}>{testimonial.handle}</div>
        </div>
      </div>
      <p className="text-[15px] leading-relaxed whitespace-pre-line" style={{ color: '#ECE4D7' }}>{testimonial.text}</p>
      {twitterStats && <TwitterStatsRow stats={twitterStats} />}
      {redditStats && <RedditStatsRow stats={redditStats} />}
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section className="px-[82px] py-20">
      <span
        className="block text-center text-[13px] font-semibold uppercase mb-3"
        style={{ color: '#B3A692', letterSpacing: '2px' }}
      >
        People love hermes agent
      </span>
      <h2
        className="text-[56px] font-extrabold uppercase text-center mb-12"
        style={{ color: '#ECE4D7' }}
      >
        MYHERMES.CLOUD MADE IT EASIER
      </h2>

      <div className="[column-count:1] md:[column-count:2] lg:[column-count:3] gap-6">
        {testimonials.map((t) => (
          <TestimonialCard key={`${t.name}-${t.handle}`} testimonial={t} />
        ))}
      </div>
    </section>
  );
}

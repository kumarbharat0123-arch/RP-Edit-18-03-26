import { Comment } from "@/components/blog-comments";

const AVATAR_COLORS = [
  "bg-blue-500",
  "bg-orange-500",
  "bg-emerald-500",
  "bg-purple-500",
  "bg-pink-500",
  "bg-indigo-500",
  "bg-slate-700",
];

const COMMENT_POOL: Omit<Comment, "id" | "likes" | "avatarColor">[] = [
  { user: "Aditya Sharma", date: "2 days ago", text: "This is exactly what I needed. The level of detail here is much better than what most coaching centers provide. Thanks for the breakdown!" },
  { user: "Priya Patel", date: "1 week ago", text: "I've been struggling with my mock scores lately, but your strategy on analysis really clicked for me. Definitely trying the 2:1 rule this weekend." },
  { user: "Rahul Verma", date: "3 days ago", text: "Great article! Can you also do a deep dive on time management specifically for the last 15 minutes of the paper?" },
  { user: "Sneha Reddy", date: "5 days ago", text: "The tips on verbal ability were a lifesaver. I used to pluralize everything in para-jumbles, but the noun-pronoun link technique is working wonders." },
  { user: "Ananya Iyer", date: "4 days ago", text: "Literally shared this with my entire study group. The 'Emotional Trap' section in the legal reasoning post is so true—I fall for it every single time!" },
  { user: "Vikram Singh", date: "6 days ago", text: "Impressive content. It's rare to see such high-quality research available for free. ResultPrep is definitely setting a new standard." },
  { user: "Karthik N.", date: "1 day ago", text: "Quick question: Does the Alligation method work for profit and loss questions involving multiple shifts in cost price? Or should I stick to the standard formula?" },
  { user: "Zoya Khan", date: "2 weeks ago", text: "I followed your newspaper reading template for a month and my reading speed has actually improved. I'm now finishing the editorial section in 20 minutes instead of 45." },
  { user: "Siddharth M.", date: "8 hours ago", text: "This is pure gold. For anyone starting out, please don't ignore the 'Invisible Giant' (Static GK). It's what saved my last mock score." },
  { user: "Ishita Gupta", date: "3 days ago", text: "The clarity in this post is amazing. I was confused about the new pattern, but this simplified everything. Looking forward to more such guides." },
  { user: "Manish Das", date: "4 days ago", text: "The 'Mental Stamina' point is so underrated. I used to gas out by the time I reached the logic section. Moving English to the start helped a lot." },
  { user: "Preeti Singh", date: "1 week ago", text: "How do I access the 'Mistake Log' spreadsheet mentioned here? Is there a direct link?" },
  { user: "Arjun Mehta", date: "5 days ago", text: "Mastering the unit digit hack for quant saved me at least 4 minutes in my last practice session. Truly effective stuff!" },
  { user: "Nidhi R.", date: "2 days ago", text: "I love the aesthetic of these blog posts. Makes reading long academic strategies so much less intimidating. Keep it up!" },
  { user: "Aman Kapoor", date: "9 hours ago", text: "Is it worth focusing on 1857-1947 history even now? Or should I shift more focus to post-independence history?" },
];

export function getRandomComments(count: number = 7): Comment[] {
  const shuffled = [...COMMENT_POOL].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count).map((comment, index) => ({
    ...comment,
    id: index + 1,
    likes: Math.floor(Math.random() * 25) + 5,
    avatarColor: AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
  }));
}

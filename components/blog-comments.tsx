import { User, MessageCircle, Heart } from "lucide-react"

export interface Comment {
  id: number;
  user: string;
  date: string;
  text: string;
  likes: number;
  avatarColor: string;
}

interface BlogCommentsProps {
  comments: Comment[];
}

export function BlogComments({ comments }: BlogCommentsProps) {
  return (
    <div className="mt-16 pt-16 border-t border-slate-100">
      <h3 className="text-2xl font-serif text-slate-900 mb-10 flex items-center gap-3">
        <MessageCircle className="w-6 h-6 text-orange-600" />
        Discussion ({comments.length})
      </h3>
      
      <div className="space-y-10">
        {comments.map((comment) => (
          <div key={comment.id} className="flex gap-4 md:gap-6">
            <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex-shrink-0 flex items-center justify-center text-white font-bold ${comment.avatarColor}`}>
              {comment.user.charAt(0)}
            </div>
            <div className="flex-grow">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-bold text-slate-900 text-sm md:text-base">{comment.user}</h4>
                <span className="text-xs text-slate-400 font-medium font-sans uppercase tracking-widest">{comment.date}</span>
              </div>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-3 font-sans">
                {comment.text}
              </p>
              <button className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-red-500 transition-colors group font-sans uppercase tracking-tighter">
                <Heart className="w-3.5 h-3.5 group-hover:fill-red-500" />
                {comment.likes} Likes
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {/* Add a fake comment input for aesthetics */}
      <div className="mt-12 p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full bg-slate-200 flex-shrink-0 flex items-center justify-center text-slate-400">
            <User className="w-5 h-5" />
          </div>
          <div className="flex-grow">
            <textarea 
              placeholder="Add to the discussion..."
              className="w-full bg-white border border-slate-200 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all resize-none h-24 font-sans"
            />
            <div className="flex justify-end">
              <button className="mt-3 px-8 py-2.5 bg-slate-900 text-white rounded-full text-xs font-black hover:bg-orange-600 transition-all uppercase tracking-widest shadow-lg shadow-slate-900/10">
                Post Comment
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

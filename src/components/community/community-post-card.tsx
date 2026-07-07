import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { ko } from "date-fns/locale";
import { Eye, Heart, MessageCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { CommunityPostSummary } from "@/types/community";

type CommunityPostCardProps = {
  post: CommunityPostSummary;
};

export function CommunityPostCard({ post }: CommunityPostCardProps) {
  return (
    <Link className="block h-full" href={`/community/${post.id}`}>
      <Card className="h-full transition hover:-translate-y-0.5 hover:shadow-soft">
        <CardHeader className="gap-3">
          <div className="flex items-center justify-between gap-3">
            <Badge variant="secondary">{post.category}</Badge>
            <span className="text-xs text-muted-foreground">{post.authorNickname}</span>
          </div>
          <CardTitle className="line-clamp-2 text-lg leading-6">{post.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="line-clamp-3 text-sm leading-6 text-muted-foreground">
            {post.excerpt}
          </p>
          <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
            <span>
              {formatDistanceToNow(new Date(post.createdAt), {
                addSuffix: true,
                locale: ko,
              })}
            </span>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1">
                <Eye className="size-3.5" />
                {post.viewCount}
              </span>
              <span className="inline-flex items-center gap-1">
                <Heart className={post.isLikedByMe ? "size-3.5 fill-current text-rosewood-700" : "size-3.5"} />
                {post.likeCount}
              </span>
              <span className="inline-flex items-center gap-1">
                <MessageCircle className="size-3.5" />
                {post.commentCount}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

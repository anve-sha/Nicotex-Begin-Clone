import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { User } from '@/lib/types';
import { differenceInDays } from 'date-fns';
import { UserPlus } from 'lucide-react';

export function UserCard({ user }: { user: User }) {
  const daysQuit = differenceInDays(new Date(), new Date(user.quitDate));

  return (
    <Card className="flex flex-col">
      <CardHeader className="flex flex-col items-center text-center">
        <Avatar className="h-20 w-20 mb-4">
          <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint={user.imageHint} />
          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <CardTitle>{user.name}</CardTitle>
        <Badge variant="secondary">
          {daysQuit} days smoke-free
        </Badge>
      </CardHeader>
      <CardContent className="flex-grow text-center">
        <p className="text-sm text-muted-foreground">"{user.bio}"</p>
      </CardContent>
      <CardFooter>
        <Button className="w-full">
          <UserPlus className="mr-2 h-4 w-4" />
          Connect
        </Button>
      </CardFooter>
    </Card>
  );
}

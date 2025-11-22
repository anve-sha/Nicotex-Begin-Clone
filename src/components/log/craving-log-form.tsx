'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { handleCravingLog, CravingLogState } from '@/app/log/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles, Loader2, Lightbulb, ShieldCheck } from 'lucide-react';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';


function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" className="w-full" disabled={pending}>
            {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
            Analyze My Craving
        </Button>
    );
}

export function CravingLogForm() {
    const initialState: CravingLogState = { message: '', error: false };
    const [state, dispatch] = useFormState(handleCravingLog, initialState);
    const { toast } = useToast();

    useEffect(() => {
        if (state.message && state.error) {
            toast({
                variant: 'destructive',
                title: 'Error',
                description: state.message,
            });
        }
    }, [state, toast]);

    return (
        <div>
            <Card>
                <form action={dispatch}>
                    <CardHeader>
                        <CardTitle>Log a Craving</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="cravingLevel">Craving Level (1-10)</Label>
                            <Select name="cravingLevel" required>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select craving level" />
                                </SelectTrigger>
                                <SelectContent>
                                    {Array.from({ length: 10 }, (_, i) => i + 1).map(level => (
                                        <SelectItem key={level} value={String(level)}>{level}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="mood">Current Mood</Label>
                            <Input id="mood" name="mood" placeholder="e.g., Stressed, Bored, Happy" required />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="activity">Current Activity</Label>
                            <Input id="activity" name="activity" placeholder="e.g., Working, Driving, After a meal" required />
                        </div>
                        
                        <div className="space-y-2">
                            <Label htmlFor="context">Additional Context (Optional)</Label>
                            <Textarea id="context" name="context" placeholder="e.g., Saw someone smoking, had coffee..." />
                        </div>
                    </CardContent>
                    <CardFooter>
                        <SubmitButton />
                    </CardFooter>
                </form>
            </Card>

            {state.prediction && (
                <div className="mt-8 space-y-6">
                    <Card className="border-primary/20 bg-accent/30">
                        <CardHeader className="flex-row items-center gap-4 space-y-0">
                            <div className="p-3 bg-background rounded-full border">
                                <Lightbulb className="text-primary" />
                            </div>
                            <div>
                                <CardTitle>Predicted Triggers</CardTitle>
                                <CardDescription>These might be contributing to your craving.</CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <ul className="list-disc pl-5 space-y-1 text-sm text-foreground/90">
                                {state.prediction.predictedTriggers.map((trigger, index) => (
                                    <li key={index}>{trigger}</li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                     <Card className="border-green-500/20 bg-green-500/5">
                        <CardHeader className="flex-row items-center gap-4 space-y-0">
                            <div className="p-3 bg-background rounded-full border">
                                <ShieldCheck className="text-green-600" />
                            </div>
                            <div>
                                <CardTitle>Personalized Interventions</CardTitle>
                                <CardDescription>Try these actions to manage the craving.</CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <ul className="list-disc pl-5 space-y-1 text-sm text-foreground/90">
                                {state.prediction.personalizedInterventions.map((intervention, index) => (
                                    <li key={index}>{intervention}</li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    );
}

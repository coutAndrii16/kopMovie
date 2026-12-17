import { Avatar, Grid, Stack, Text } from '../../ui'
import type { CastMember } from '../../types/tmdb'

export default function CastList({ cast }: { cast: CastMember[] }) {
    if (cast.length === 0) return <Text tone="muted">Інформація про акторів відсутня.</Text>

    return (
        <Grid as="ul" cols={4} gap={3}>
            {cast.map((actor) => (
                <li key={actor.id}>
                    <Stack direction="row" align="center" gap={2.5}>
                        <Avatar
                            name={actor.name}
                            src={actor.profile_path ? `https://image.tmdb.org/t/p/w185${actor.profile_path}` : null}
                        />
                        <div className="min-w-0">
                            <Text as="p" variant="subheading" truncate>
                                {actor.name}
                            </Text>
                            <Text variant="caption" tone="muted" truncate>
                                {actor.character || '—'}
                            </Text>
                        </div>
                    </Stack>
                </li>
            ))}
        </Grid>
    )
}
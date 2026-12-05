import { Box, Button } from "@mui/material";
import { profileSchema, type ProfileSchema } from "../../lib/schemas/profileSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useParams } from "react-router";
import { useProfile } from "../../lib/hooks/useProfile";
import { useEffect } from "react";
import TextInput from "../../app/shared/components/TextInput";

type Props = {
    setEditMode: (editMode: boolean) => void
}

export default function ProfileEdit({ setEditMode }: Props) {
    const { reset, control, handleSubmit, formState: { isDirty, isValid } } = useForm<ProfileSchema>({
        mode: 'onTouched',
        resolver: zodResolver(profileSchema)
    });
    const { id } = useParams();
    const { profile, editProfile } = useProfile(id);

    useEffect(() => {
        reset({
            displayName: profile?.displayName,
            bio: profile?.bio || '',
        });
    }, [profile, reset]);

    const onSubmit = (data: ProfileSchema) => {
        editProfile.mutate(data, {
            onSuccess: () => {
                setEditMode(false);
            }
        })
    }

    return (
        <Box component='form' onSubmit={handleSubmit(onSubmit)}
            sx={{
                display: 'flex', flexDirection: 'column',
                alignContent: 'center', gap: 3, mt: 3
            }}>
            <TextInput label='Display Name' name='displayName' control={control} />
            <TextInput
                label='Add your bio'
                name='bio'
                control={control}
                multiline
                rows={4}
            />
            <Button
                type='submit'
                variant='contained'
                disabled={!isValid || !isDirty || editProfile.isPending}
            >
                Update profile
            </Button>
        </Box>
    )
}

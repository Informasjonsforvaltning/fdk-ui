'use client';

import { useState } from 'react';
import { Button, type ButtonProps, Tooltip } from '@digdir/designsystemet-react';
import { FilesIcon } from '@navikt/aksel-icons';
import type { LocaleCodes } from '../core/locale';

const copyLabels = {
    nb: { copyLabel: 'Kopier', copiedLabel: 'Kopiert!' },
    nn: { copyLabel: 'Kopier', copiedLabel: 'Kopiert!' },
    en: { copyLabel: 'Copy', copiedLabel: 'Copied!' },
} as const;

type CopyButtonProps = {
    locale?: LocaleCodes;
    copyOnClick: string;
} & ButtonProps & React.HTMLAttributes<HTMLButtonElement>;

const CopyButton = ({ locale = 'nb', copyOnClick, ...props }: CopyButtonProps) => {
    const [clicked, setClicked] = useState(false);
    const { copyLabel, copiedLabel } = copyLabels[locale];

    const copyToClipboard = (text: string) => {
        setClicked(true);
        navigator.clipboard.writeText(text);
    };

    return (
        <Tooltip
            content={clicked ? copiedLabel : copyLabel}
            placement='top'
        >
            <Button
                data-size='sm'
                variant='secondary'
                onClick={() => copyToClipboard(copyOnClick)}
                onMouseLeave={() => setClicked(false)}
                {...props}
            >
                <FilesIcon aria-hidden />
                <span className={'sr-only'}>{copyLabel}</span>
            </Button>
        </Tooltip>
    );
};

export default CopyButton;

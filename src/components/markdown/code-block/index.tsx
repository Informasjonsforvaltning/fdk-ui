'use client';

import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import vscDarkPlus from 'react-syntax-highlighter/dist/esm/styles/prism/vsc-dark-plus.js';
import CopyButton from '../../copy-button';
import type { LocaleCodes } from '../../core/locale';
import styles from './styles.module.scss';

export type CodeBlockProps = {
    children: string;
    language?: string;
    locale?: LocaleCodes;
};

const CodeBlock = ({ children, language, locale }: CodeBlockProps) => {
    return (
        <div
            className={styles.wrapper}
            data-code-block=''
        >
            <div className={styles.copyButton}>
                <CopyButton
                    locale={locale}
                    copyOnClick={children}
                    data-color-scheme='dark'
                    variant='tertiary'
                    icon
                />
            </div>
            <div className={styles.scrollContainer}>
                <SyntaxHighlighter
                    language={language}
                    style={vscDarkPlus}
                    PreTag='div'
                    tabIndex={0}
                >
                    {children}
                </SyntaxHighlighter>
            </div>
        </div>
    );
};

export default CodeBlock;

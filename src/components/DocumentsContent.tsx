"use client";

import styled from "styled-components";
import { useLocale } from "next-intl";
import Container from "@/src/components/Container";
import { Typography } from "@/src/components/Typography";
import { colors } from "@/src/styles/colors";
import { DesktopContainer, MobileContainer } from "@/src/components/Responsive";
import Button from "@/src/components/Button";
import { useRouter } from "@/src/i18n/routing";
import DownloadIcon from "@/src/icons/DownloadIcon";

const Wrapper = styled.main`
  padding: 134px 130px;
  position: relative;
  overflow: hidden;
  min-height: 100vh;
  @media (max-width: 1080px) {
    padding: 122px 0 48px 0;
  }
`;

const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 64px;
  @media (max-width: 1080px) {
    margin-bottom: 32px;
  }
`;

const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  @media (max-width: 1080px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }
`;

const Card = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 24px 28px;
  border-radius: 24px;
  background: ${colors.background.white};
  border: 1px solid ${colors.border.light};
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    border-color 0.2s ease;
  &:hover {
    transform: translateY(-2px);
    border-color: ${colors.state.focus.ring};
    box-shadow: 0 12px 28px rgba(30, 41, 59, 0.08);
  }
  @media (max-width: 1080px) {
    flex-direction: column;
    align-items: stretch;
    padding: 20px;
    border-radius: 16px;
    &:hover {
      transform: none;
    }
  }
`;

const FileBadge = styled.span`
  display: inline-flex;
  align-self: flex-start;
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: ${colors.text.primary};
  background: ${colors.text.tertiary};
`;

const CardText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const DownloadLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  border-radius: 999px;
  background: ${colors.text.tertiary};
  color: ${colors.text.primary};
  text-decoration: none;
  white-space: nowrap;
  flex-shrink: 0;
  font-weight: 600;
  transition: background 0.2s ease;
  &:hover {
    background: ${colors.state.focus.ring};
  }
  &:focus-visible {
    outline: 2px solid ${colors.state.focus.outline};
    outline-offset: 2px;
  }
  @media (max-width: 1080px) {
    justify-content: center;
    width: 100%;
    box-sizing: border-box;
  }
`;

const EmptyState = styled.div`
  padding: 48px 32px;
  border-radius: 24px;
  border: 1px dashed ${colors.border.tertiary};
  text-align: center;
`;

const Thumb = styled.img`
  width: 112px;
  height: auto;
  flex-shrink: 0;
  border-radius: 12px;
  border: 1px solid ${colors.border.light};
  box-shadow: 0 6px 16px rgba(30, 41, 59, 0.12);
  background: ${colors.background.white};
  @media (max-width: 1080px) {
    width: 84px;
  }
`;

const DocCount = styled.span`
  font-size: 14px;
  color: ${colors.text.light};
`;

const CardMain = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
  flex: 1;
  min-width: 0;
  @media (max-width: 1080px) {
    align-items: flex-start;
  }
`;

const HeaderActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
`;

const ButtonWrapper = styled.div`
  max-width: 133px;
  margin-bottom: 24px;
  @media (max-width: 1080px) {
    margin-bottom: 16px;
    max-width: 127px;
  }
`;

interface DocumentItem {
  title: string;
  description?: string;
  file: string;
  thumbnail?: string;
  pages?: number;
  size?: string;
}

interface DocumentsContentProps {
  content: Record<string, unknown>;
}

const DocumentsContent = ({ content }: DocumentsContentProps) => {
  const locale = useLocale();
  const router = useRouter();
  const items = (content.items as DocumentItem[] | undefined) ?? [];
  const title = content.title as string;
  const description = content.description as string;
  const downloadLabel = content.download as string;
  const downloadAllLabel = content.download_all as string;
  const downloadAllFile = content.download_all_file as string;
  const emptyText = content.empty as string;

  return (
    <Wrapper>
      <Container>
        <ButtonWrapper>
          <Button variant="back" onClick={() => router.push("/")} />
        </ButtonWrapper>
        <Header>
          <DesktopContainer>
            <Typography
              variant={locale === "ka" ? "display-lgUppercase" : "display-lg"}
              color={colors.text.dark}
              weight="bold"
            >
              {title}
            </Typography>
          </DesktopContainer>
          <MobileContainer>
            <Typography
              variant={locale === "ka" ? "display-xsUppercase" : "display-xs"}
              color={colors.text.dark}
              weight="bold"
            >
              {title}
            </Typography>
          </MobileContainer>
          {!!description && (
            <Typography
              variant="text-md"
              color={colors.text.light}
              weight="regular"
            >
              {description}
            </Typography>
          )}
          {items.length > 0 && !!downloadAllFile && (
            <HeaderActions>
              <DownloadLink href={downloadAllFile} download>
                <DownloadIcon />
                {downloadAllLabel}
              </DownloadLink>
              <DocCount>
                {locale === "ka"
                  ? `${items.length} დოკუმენტი · ZIP`
                  : `${items.length} documents · ZIP`}
              </DocCount>
            </HeaderActions>
          )}
        </Header>

        {items.length > 0 ? (
          <List>
            {items.map((item, index) => (
              <Card key={`${item.file}-${index}`}>
                <CardMain>
                  {!!item.thumbnail && (
                    <Thumb
                      src={item.thumbnail}
                      alt=""
                      loading="lazy"
                      width={96}
                      height={136}
                    />
                  )}
                  <CardText>
                    <FileBadge>PDF</FileBadge>
                    <Typography
                      variant="text-mdOneline"
                      color={colors.text.dark}
                      weight="semibold"
                    >
                      {item.title}
                    </Typography>
                    {!!item.description && (
                      <Typography
                        variant="text-sm"
                        color={colors.text.light}
                        weight="regular"
                      >
                        {item.description}
                      </Typography>
                    )}
                    {(!!item.pages || !!item.size) && (
                      <Typography
                        variant="text-sm"
                        color={colors.text.light}
                        weight="regular"
                      >
                        {[
                          item.pages
                            ? locale === "ka"
                              ? `${item.pages} გვერდი`
                              : `${item.pages} pages`
                            : null,
                          item.size,
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </Typography>
                    )}
                  </CardText>
                </CardMain>
                <DownloadLink href={item.file} download>
                  <DownloadIcon />
                  {downloadLabel}
                </DownloadLink>
              </Card>
            ))}
          </List>
        ) : (
          <EmptyState>
            <Typography
              variant="text-md"
              color={colors.text.light}
              weight="regular"
            >
              {emptyText}
            </Typography>
          </EmptyState>
        )}

      </Container>
    </Wrapper>
  );
};

export default DocumentsContent;

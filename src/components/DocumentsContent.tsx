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
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const Card = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 24px 32px;
  border-radius: 24px;
  background: ${colors.background.white};
  border: 1px solid ${colors.border.light};
  @media (max-width: 1080px) {
    flex-direction: column;
    align-items: flex-start;
    padding: 20px;
    border-radius: 16px;
  }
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
  &:hover {
    background: ${colors.state.focus.ring};
  }
  &:focus-visible {
    outline: 2px solid ${colors.state.focus.outline};
    outline-offset: 2px;
  }
`;

const EmptyState = styled.div`
  padding: 48px 32px;
  border-radius: 24px;
  border: 1px dashed ${colors.border.tertiary};
  text-align: center;
`;

const ButtonWrapper = styled.div`
  max-width: 133px;
  margin-top: 48px;
  @media (max-width: 1080px) {
    margin-top: 32px;
    max-width: 127px;
  }
`;

interface DocumentItem {
  title: string;
  description?: string;
  file: string;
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
  const emptyText = content.empty as string;

  return (
    <Wrapper>
      <Container>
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
        </Header>

        {items.length > 0 ? (
          <List>
            {items.map((item, index) => (
              <Card key={`${item.file}-${index}`}>
                <CardText>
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
                </CardText>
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

        <ButtonWrapper>
          <Button variant="back" onClick={() => router.push("/")} />
        </ButtonWrapper>
      </Container>
    </Wrapper>
  );
};

export default DocumentsContent;

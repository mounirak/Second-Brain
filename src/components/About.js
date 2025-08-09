import { Box, Typography, IconButton, Divider, Tooltip } from '@mui/material';
import { GitHub, LinkedIn, Twitter, Email } from '@mui/icons-material';
import { keyframes } from '@mui/system';

// Animation for the hover effect
const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.1); }
  100% { transform: scale(1); }
`;

const socialLinks = [
  {
    name: 'GitHub',
    icon: <GitHub fontSize="medium" />,
    url: 'https://github.com/yourusername',
    ariaLabel: 'Visit my GitHub profile'
  },
  {
    name: 'LinkedIn',
    icon: <LinkedIn fontSize="medium" />,
    url: 'https://linkedin.com/in/yourusername',
    ariaLabel: 'Visit my LinkedIn profile'
  },
  {
    name: 'Twitter',
    icon: <Twitter fontSize="medium" />,
    url: 'https://twitter.com/yourusername',
    ariaLabel: 'Visit my Twitter profile'
  },
  {
    name: 'Email',
    icon: <Email fontSize="medium" />,
    url: 'mailto:youremail@example.com',
    ariaLabel: 'Send me an email'
  }
];

const AboutMeFooter = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Box 
      component="footer"
      sx={{
        backgroundColor: 'rgba(93, 78, 96, 0.95)',
        color: '#FFF7F3',
        py: 6,
        px: { xs: 2, md: 4 },
        mt: 'auto',
        fontFamily: 'fontak, sans-serif',
        backdropFilter: 'blur(8px)',
        borderTop: '1px solid rgba(255, 247, 243, 0.1)',
        boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.1)'
      }}
      aria-label="About and contact information"
    >
      <Box
        sx={{
          maxWidth: 1200,
          margin: '0 auto',
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          justifyContent: 'space-between',
          alignItems: { xs: 'center', md: 'flex-start' },
          gap: 4
        }}
      >
        {/* About Section */}
        <Box sx={{ 
          maxWidth: { xs: '100%', md: 500 },
          textAlign: { xs: 'center', md: 'left' }
        }}>
          <SectionHeader>About Me</SectionHeader>
          <SectionText>
            Full-stack developer passionate about creating beautiful, functional applications. 
            Let's connect and build something amazing together!
          </SectionText>
          
          <SectionHeader sx={{ mt: 3 }}>About Second Brain</SectionHeader>
          <SectionText>
            Second Brain is your personal productivity hub — designed to help you capture ideas, 
            organize your tasks, and focus better. With an integrated notes system, 
            a powerful to-do list, and the Pomodoro technique built in, 
            it keeps you organized and motivated throughout the day.
          </SectionText>
        </Box>

        {/* Social Media Links */}
        <Box sx={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: { xs: 'center', md: 'flex-end' },
          gap: 2,
          minWidth: { xs: '100%', md: 'auto' }
        }}>
          <SectionHeader>Connect With Me</SectionHeader>
          <Box 
            sx={{ 
              display: 'flex', 
              gap: 1.5,
              flexWrap: 'wrap',
              justifyContent: { xs: 'center', md: 'flex-end' }
            }}
            aria-label="Social media links"
          >
            {socialLinks.map((link) => (
              <SocialIconButton 
                key={link.name}
                name={link.name}
                icon={link.icon}
                url={link.url}
                ariaLabel={link.ariaLabel}
              />
            ))}
          </Box>
        </Box>
      </Box>

      {/* Copyright */}
      <Divider sx={{ 
        my: 4, 
        borderColor: 'rgba(255, 247, 243, 0.15)',
        width: '80%',
        mx: 'auto'
      }} />
      <Typography 
        variant="body2" 
        align="center"
        sx={{ 
          opacity: 0.7,
          fontSize: '0.9rem',
          letterSpacing: '0.5px'
        }}
      >
        © {currentYear} Mounir AK. All rights reserved.
      </Typography>
    </Box>
  );
};

// Reusable components
const SectionHeader = ({ children, sx }) => (
  <Typography 
    variant="h6" 
    sx={{ 
      mb: 2, 
      fontWeight: 700,
      fontSize: '1.25rem',
      color: '#F4D35E',
      textTransform: 'uppercase',
      letterSpacing: '1px',
      ...sx
    }}
  >
    {children}
  </Typography>
);

const SectionText = ({ children }) => (
  <Typography 
    variant="body1" 
    sx={{ 
      lineHeight: 1.7,
      fontSize: '1.05rem',
      opacity: 0.9
    }}
  >
    {children}
  </Typography>
);

const SocialIconButton = ({ name, icon, url, ariaLabel }) => (
  <Tooltip title={name} arrow>
    <IconButton 
      aria-label={ariaLabel}
      href={url} 
      target={name !== 'Email' ? '_blank' : '_self'}
      rel="noopener noreferrer"
      sx={{ 
        color: '#FFF7F3',
        backgroundColor: 'rgba(255, 247, 243, 0.08)',
        '&:hover': {
          backgroundColor: 'rgba(244, 211, 94, 0.3)',
          animation: `${pulse} 0.5s ease`,
          color: '#F4D35E',
          transform: 'translateY(-2px)'
        },
        transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
        width: 48,
        height: 48
      }}
    >
      {icon}
    </IconButton>
  </Tooltip>
);

export default AboutMeFooter;
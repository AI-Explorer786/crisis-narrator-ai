import React, { useEffect, useState } from 'react';
import ForgeReconciler, { Text, Strong, Box, Stack, Badge, SectionMessage } from '@forge/react';
import { invoke } from '@forge/bridge';

const App = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    invoke('getIncidentStory').then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return <Text>Analyzing ticket context and comments...</Text>;
  }

  if (!data || data.error) {
    return <SectionMessage appearance="error"><Text>{data?.error || 'Could not load ticket.'}</Text></SectionMessage>;
  }

  return (
    <Stack space="space.200">
      <Box>
        <Badge appearance="removed">INCIDENT CONTEXT SYNTHESIZED ({data.commentsCount} COMMENTS)</Badge>
      </Box>

      <SectionMessage title="1. Developer Technical Timeline & Root Cause" appearance="information">
        <Text><Strong>Issue:</Strong> {data.summary} ({data.status} | {data.priority})</Text>
        <Text><Strong>Latest Context:</Strong> {data.latestUpdate}</Text>
      </SectionMessage>

      <SectionMessage title="2. Human-Verified Stakeholder Update (Draft)" appearance="warning">
        <Text>{data.stakeholderDraft}</Text>
        <Text><Strong>Safety Check:</Strong> Please verify details before sharing with external clients.</Text>
      </SectionMessage>

      <SectionMessage title="3. Post-Mortem & Prevention Lesson" appearance="discovery">
        <Text>{data.postMortem}</Text>
      </SectionMessage>
    </Stack>
  );
};

ForgeReconciler.render(<App />);

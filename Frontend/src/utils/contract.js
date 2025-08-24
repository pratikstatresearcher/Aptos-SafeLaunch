import { AptosClient } from 'aptos';
import { CONTRACT_ADDRESS, NETWORK } from '../config';

const client = new AptosClient(NETWORK);

// Register a new project
export const registerProject = async (name, contractAddress) => {
  const transaction = {
    arguments: [name, contractAddress],
    function: `${CONTRACT_ADDRESS}::safelaunch::register_project`,
    type: 'entry_function_payload',
    type_arguments: [],
  };

  const response = await window.aptos.signAndSubmitTransaction(transaction);
  return response;
};

// Check if project exists
export const checkProjectExists = async (contractAddress) => {
  try {
    const response = await client.view({
      function: `${CONTRACT_ADDRESS}::safelaunch::project_exists`,
      arguments: [contractAddress],
      type_arguments: [],
    });
    return response[0];
  } catch (error) {
    return false;
  }
};

// Get project name
export const getProjectName = async (contractAddress) => {
  try {
    const response = await client.view({
      function: `${CONTRACT_ADDRESS}::safelaunch::get_name`,
      arguments: [contractAddress],
      type_arguments: [],
    });
    return response[0];
  } catch (error) {
    return null;
  }
};

// Get project creator
export const getProjectCreator = async (contractAddress) => {
  try {
    const response = await client.view({
      function: `${CONTRACT_ADDRESS}::safelaunch::get_creator`,
      arguments: [contractAddress],
      type_arguments: [],
    });
    return response[0];
  } catch (error) {
    return null;
  }
};
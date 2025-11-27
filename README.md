
# Soteria Multiple Node Manager

Manage multiple nodes on the same machine


    This script will generate configuration for 5 Soteria nodes
    in sub folder node_1, node_2 etc.
    
    RPC user name and passwords will be re-generated each time you run this script.


## ⚠️ Port Numbers

By default, Soteria uses:
- P2P port: 8323
- RPC port: 7896

This script overrides those defaults. Because you cannot bind multiple daemons to the same port, the script increments the ports for each node:

- Node 1 → P2P: 8401, RPC: 7901
- Node 2 → P2P: 8402, RPC: 7902
- ...
- Node N → P2P: 8400+N, RPC: 7900+N

This allows you to run **5 nodes on the same machine** without conflicts.  
If you only want to run a single node, you can ignore these overrides and stick with the default Soteria ports.


# You need
You need to have Node.js installed, 
https://nodejs.org/en/


# Step 1
Run "setupNodes", it will create config for 5 nodes

```node setupNodes```

# Install dependencies
Change working directory to ./manager
Install Node.js dependencies by running command

```npm install ```

# nodes.json
Create a file called nodes.json. 

nodes.json should list your Soteria nodes with full path.
Only list the nodes you intend to run. Perhaps you dont start with 5 nodes

See nodes_EXAMPLE.json for inspiration
```
[
  {
    "id": "node1",
    "datadir": "c:\\soterianodes\\nodemanager\\node_1"
  }
]

```

# Start your nodes

Start the nodes you want to run.
Perhaps you start with just one.

Change directory to c:\\soterianodes\\nodemanager\\node_1
run 

Optional: if you are on windows you can run ``` title N1 ```. That will set the name of the command window to N1.


```soteriad -datadir=. ```

Your node is now up and running.

# Fetch meta-data from your nodes
Now your nodes are running and of course you wanna check their state.

Go to directory ./manager
run command

```node worker ``` 

worker is a process that will fetch meta-data from your nodes every X seconds and place the data in the ./data folder

# Graphical user interface (GUI) for you meta-data

In folder ./manager
run the command
``` npx serve ```

Open your web browser http://localhost:5000

The web page shows the current status of your nodes.
Refresh the page for updates.

The web page is accessible in your network.
Let say your desktop computer has ip 192.168.1.94 then you can access the page from your smart phone on URL http://192.168.1.94:5000

# MISC

### Path
add soteriad and soteria-cli to your as environment variables/path
```
C:\Program Files\Soteria
C:\Program Files\Soteria\daemon
```
### Starting a node


```Soteriad -datadir=c:\\soterianodes\\nodemanager\\node1```

### Stopping a node

``` soteria-cli -datadir=c:\\soterianodes\\nodemanager\\node1 stop```

### Performance and Anti-virus software
Tell your anti-virus program to exclude soteriad

https://support.microsoft.com/en-us/windows/add-an-exclusion-to-windows-security-811816c0-4dfd-af4a-47e4-c301afe13b26








